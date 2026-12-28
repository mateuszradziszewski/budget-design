import type { Page, Route } from '@playwright/test';

/** Empty read-model page used by browser-scoped Empty and Filtered No Results stubs. */
export const EMPTY_LIST_PAGE = {
  items: [],
  pageNumber: 0,
  pageSize: 10,
  totalItems: 0,
};

/** Command failure response used by browser-scoped failure captures. */
export const FAILED_COMMAND_RESPONSE = {
  status: 500,
  contentType: 'application/json',
  body: '{"error":"Internal Server Error"}',
};

export type RoutePredicate = (url: URL) => boolean;

/**
 * Register a route override before navigation. A held route intentionally never
 * resolves, keeping the corresponding request pending for the lifetime of the
 * page; Playwright cancels it when the page closes.
 */
export async function holdRoute(
  page: Page,
  pattern: string,
  predicate?: RoutePredicate,
): Promise<void> {
  await page.route(pattern, (route: Route) => {
    if (predicate && !predicate(new URL(route.request().url()))) {
      return route.continue();
    }
    // Intentionally held: no fulfill, abort, or continue.
    return undefined;
  });
}

/**
 * Fulfill matching requests with a JSON body or status, leaving non-matching
 * requests to the running backend.
 */
export async function fulfillRoute(
  page: Page,
  pattern: string,
  response: unknown,
  predicate?: RoutePredicate,
): Promise<void> {
  await page.route(pattern, (route: Route) => {
    if (predicate && !predicate(new URL(route.request().url()))) {
      return route.continue();
    }
    return route.fulfill(response === FAILED_COMMAND_RESPONSE ? FAILED_COMMAND_RESPONSE : { json: response });
  });
}

/**
 * Abort matching requests at the browser network layer so they never reach the
 * backend and never respond. Use this for command-failure and load-error
 * states where no data must be written or returned.
 */
export async function abortRoute(
  page: Page,
  pattern: string,
  predicate?: RoutePredicate,
): Promise<void> {
  await page.route(pattern, (route: Route) => {
    if (predicate && !predicate(new URL(route.request().url()))) {
      return route.continue();
    }
    return route.abort();
  });
}

/**
 * Browser-scoped wallet currency options: PLN is free, USD and EUR are already
 * assigned to seeded wallets and therefore disabled in the selector.
 */
export const WALLET_CURRENCIES = [
  { currencyCode: 'PLN', hasAssociatedWallet: false },
  { currencyCode: 'USD', hasAssociatedWallet: true },
  { currencyCode: 'EUR', hasAssociatedWallet: true },
];

/** Ensure no command from a capture can ever reach the backend. */
export async function stubFailedCommands(page: Page): Promise<void> {
  await abortRoute(page, '**/api/commands');
}

/**
 * Hold command submissions briefly so the frontend shows a loading state, then
 * respond with a fake success so the command never reaches the backend. Used
 * for Submitting states where the Save button must appear in loading state.
 */
export async function stubCommandDelayed(
  page: Page,
  delayMs = 500,
): Promise<void> {
  await page.route('**/api/commands', async (route: Route) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: '{"correlationId":"inventory-capture"}',
      });
    } catch {
      // Page or context was closed before the delayed response could be sent.
    }
  });
}

/** Hold command submissions in flight for the duration of the page. */
export async function holdCommands(page: Page): Promise<void> {
  await holdRoute(page, '**/api/commands');
}

/** Stub the wallet currency catalogue used by wallet forms and settings. */
export async function stubWalletCurrencies(page: Page): Promise<void> {
  await fulfillRoute(page, '**/api/wallet-currency', WALLET_CURRENCIES);
}

/** Hold a single-item settings read in flight (Loading state). */
export async function holdSingleItem(
  page: Page,
  resource: 'bank-accounts' | 'wallets',
  id: string,
): Promise<void> {
  await holdRoute(page, `**/api/${resource}/${id}`);
}

/** Make a single-item settings read fail with an HTTP 500 (Error state). */
export async function stubLoadError(
  page: Page,
  resource: 'bank-accounts' | 'wallets',
  id: string,
): Promise<void> {
  await fulfillRoute(page, `**/api/${resource}/${id}`, FAILED_COMMAND_RESPONSE);
}

/** Stub taxonomy hierarchy reads as empty (Empty state). */
export async function stubTaxonomyEmpty(page: Page): Promise<void> {
  await fulfillRoute(page, '**/api/expense-taxonomy/nodes*', []);
}

/** Hold taxonomy hierarchy reads in flight (Loading state). */
export async function stubHoldTaxonomyLoading(page: Page): Promise<void> {
  await holdRoute(page, '**/api/expense-taxonomy/nodes*');
}

/** Stub a list read model as empty (initial Empty state). */
export async function stubEmptyList(
  page: Page,
  resource: 'bank-accounts' | 'wallets',
): Promise<void> {
  await fulfillRoute(page, `**/api/${resource}/count`, 0);
  await fulfillRoute(page, `**/api/${resource}?*`, EMPTY_LIST_PAGE);
}

/** Stub a list read model as loading forever (initial Loading state). */
export async function holdListLoading(
  page: Page,
  resource: 'bank-accounts' | 'wallets',
): Promise<void> {
  await holdRoute(page, `**/api/${resource}/count`);
  await holdRoute(page, `**/api/${resource}?*`);
}

/**
 * Return an empty page only for filtered list queries so the real filter chip
 * is added through the UI while the backend's filtered-query behavior cannot
 * make the capture flaky.
 */
export async function stubFilteredEmptyList(
  page: Page,
  resource: 'bank-accounts' | 'wallets',
): Promise<void> {
  await fulfillRoute(
    page,
    `**/api/${resource}?*`,
    EMPTY_LIST_PAGE,
    (url) => url.searchParams.has('q'),
  );
}
