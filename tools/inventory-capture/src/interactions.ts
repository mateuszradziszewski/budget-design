import { expect, type Locator, type Page } from '@playwright/test';
import {
  DATASET,
  FEATURED_ACCOUNT_NAME,
  FEATURED_TAXONOMY_CATEGORY_NAME,
  FEATURED_TAXONOMY_GROUP_NAME,
  FEATURED_WALLET_NAME,
  type BankAccountSeed,
  type WalletSeed,
} from './seed/dataset';
import {
  holdListLoading,
  stubCommandDelayed,
  stubEmptyList,
  stubFailedCommands,
  stubFilteredEmptyList,
  stubHoldTaxonomyLoading,
  stubTaxonomyEmpty,
  stubWalletCurrencies,
  stubLoadError,
  holdSingleItem,
} from './stubs';
import type { Viewport } from './manifest';

function requireAccount(name: string): BankAccountSeed {
  const account = DATASET.accounts.find((candidate) => candidate.name === name);
  if (!account) {
    throw new Error(`Seed dataset is missing the featured account "${name}"`);
  }
  return account;
}

function requireWallet(name: string): WalletSeed {
  const wallet = DATASET.wallets.find((candidate) => candidate.name === name);
  if (!wallet) {
    throw new Error(`Seed dataset is missing the featured wallet "${name}"`);
  }
  return wallet;
}

export const featuredAccount = requireAccount(FEATURED_ACCOUNT_NAME);
export const featuredWallet = requireWallet(FEATURED_WALLET_NAME);
export const ACCOUNT_SETTINGS_ROUTE = '/bank-accounts/3';
export const WALLET_SETTINGS_ROUTE = '/wallets/1';

/** Locate a settings card by its exact heading. */
export function settingsCard(page: Page, heading: string) {
  return page
    .locator('.MuiPaper-root')
    .filter({ has: page.getByRole('heading', { name: heading, exact: true }) });
}

/** Assert the currency display name for a currency code. */
const CURRENCY_NAMES = {
  PLN: 'Polski złoty',
  USD: 'Dolar amerykański',
  EUR: 'Euro',
} as const;

async function assertTaxonomyGroups(page: Page): Promise<void> {
  await expect(
    page.getByRole('heading', { name: 'Expense Taxonomy', level: 5 }),
  ).toBeVisible();
  await expect(page.getByTestId('hierarchy-panel')).toBeVisible();
  await expect(page.getByTestId('details-panel')).toBeVisible();

  const groupNames = page.getByTestId('hierarchy-panel').locator('[data-node-type="GROUP"]');
  for (const group of DATASET.taxonomy) {
    await expect(
      groupNames.locator(`[data-node-name="${group.name}"]`),
    ).toBeVisible();
  }
}

async function expandFeaturedGroup(page: Page): Promise<void> {
  await page.getByRole('button', { name: `Expand ${FEATURED_TAXONOMY_GROUP_NAME}` }).click();
  await expect(
    page.locator(
      `[data-testid="taxonomy-node-row"][data-node-name="${FEATURED_TAXONOMY_CATEGORY_NAME}"][data-node-type="CATEGORY"]`,
    ),
  ).toBeVisible();
}

function featuredTaxonomyCategory() {
  const group = DATASET.taxonomy.find((g) => g.name === FEATURED_TAXONOMY_GROUP_NAME);
  const category = group?.categories.find((c) => c.name === FEATURED_TAXONOMY_CATEGORY_NAME);
  if (!category) {
    throw new Error(
      `Seed dataset is missing "${FEATURED_TAXONOMY_GROUP_NAME}" > "${FEATURED_TAXONOMY_CATEGORY_NAME}"`,
    );
  }
  return category;
}

async function selectFeaturedCategory(page: Page): Promise<void> {
  await expandFeaturedGroup(page);
  await page
    .locator(
      `[data-testid="taxonomy-node-row"][data-node-name="${FEATURED_TAXONOMY_CATEGORY_NAME}"][data-node-type="CATEGORY"]`,
    )
    .click();
  const category = featuredTaxonomyCategory();
  await expect(page.getByTestId('name-input')).toHaveValue(category.name);
  await expect(page.getByTestId('description-input')).toHaveValue(category.description);
  await expect(page.getByTestId('essential-checkbox')).toBeChecked();
  await expect(page.getByRole('button', { name: 'Edit Timeline' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Delete Category' })).toBeVisible();
}

/** Walk the filter builder UI to commit a text "contains" filter. */
async function addTextFilter(page: Page, value: string): Promise<void> {
  const popover = page.locator('.MuiPopover-root');
  await page.getByRole('button', { name: 'Add filter' }).click();
  await expect(popover.getByRole('heading', { name: 'Property' })).toBeVisible();
  await expect(popover.locator('input[placeholder="Search properties..."]')).toBeVisible();
  await popover.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(popover.getByRole('heading', { name: 'Operator' })).toBeVisible();
  await popover.getByRole('button', { name: 'contains', exact: true }).click();
  await expect(popover.locator('input')).toBeVisible();
  await popover.locator('input').fill(value);
  await popover.locator('input').press('Enter');
  await expect(popover).toBeHidden();
}

// ---------------------------------------------------------------------------
// Application shell
// ---------------------------------------------------------------------------

export async function prepareShellDefault(page: Page, viewport: Viewport): Promise<void> {
  await page.waitForLoadState('networkidle');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'breadcrumb' })).toBeVisible();

  if (viewport.name === 'desktop') {
    await expect(page.getByRole('navigation', { name: 'Desktop' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Collapse navigation menu' })).toBeVisible();
    const nav = await page.getByRole('navigation', { name: 'Desktop' }).boundingBox();
    expect(nav?.width).toBeGreaterThan(300);
  } else if (viewport.name === 'tablet') {
    // Give MUI's responsive drawer a moment to hydrate at the tablet breakpoint.
    await page.waitForTimeout(1000);
    const tabletNav = page.locator('nav[aria-label="Tablet"]');
    await expect(tabletNav).toBeVisible();
    const box = await tabletNav.boundingBox();
    expect(box?.width).toBeGreaterThan(40);
    expect(box?.width).toBeLessThan(100);
    await expect(page.getByRole('button', { name: 'Expand navigation menu' })).toBeVisible();
  } else {
    await page.waitForTimeout(1000);
    await expect(page.getByRole('button', { name: 'Expand navigation menu' })).toBeVisible();
    // At mobile, the Phone drawer exists in the DOM (keepMounted: true) but is
    // hidden when closed. We can only verify it exists and the toggle is visible.
    await expect(page.locator('nav[aria-label="Phone"]')).toBeAttached();
  }
}

export async function prepareShellNavigationDrawerOpen(
  page: Page,
  viewport: Viewport,
): Promise<void> {
  await page.waitForLoadState('networkidle');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  if (viewport.name === 'desktop') {
    // Desktop starts with the labeled sidebar expanded: open matches default.
    await expect(page.getByRole('button', { name: 'Collapse navigation menu' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Desktop' })).toBeVisible();
    const nav = await page.getByRole('navigation', { name: 'Desktop' }).boundingBox();
    expect(nav?.width ?? 0).toBeGreaterThan(300);
  } else {
    // Tablet/mobile: clicking Expand opens an overlay drawer that replaces the
    // rail. The overlay's nav items may render as non-link elements, so use
    // text matchers rather than role="link".
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: 'Expand navigation menu' }).click();
    await page.waitForTimeout(500);
    
    if (viewport.name === 'tablet') {
      // At tablet, the overlay replaces the Tablet rail. Check for visible content.
      await expect(page.getByText('Main items', { exact: true }).first()).toBeVisible();
      await expect(page.getByText('Bank Accounts').first()).toBeVisible();
      await expect(page.getByText('Expense Taxonomy').first()).toBeVisible();
    } else {
      // At mobile, scope to the Phone nav which opens as an overlay.
      const phoneNav = page.locator('nav[aria-label="Phone"]');
      await expect(phoneNav).toBeVisible({ timeout: 10000 });
      await expect(phoneNav.getByText('Main items', { exact: true })).toBeVisible();
      await expect(phoneNav.getByText('Bank Accounts')).toBeVisible();
      await expect(phoneNav.getByText('Expense Taxonomy')).toBeVisible();
    }
  }
}

// ---------------------------------------------------------------------------
// Accounts list
// ---------------------------------------------------------------------------

export const beforeAccountsListEmpty = (page: Page) => stubEmptyList(page, 'bank-accounts');
export const beforeAccountsListLoading = (page: Page) => holdListLoading(page, 'bank-accounts');
export const beforeAccountsListFilteredNoResults = (page: Page) =>
  stubFilteredEmptyList(page, 'bank-accounts');

export async function prepareAccountsListDefault(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Bank Accounts', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add new' })).toBeVisible();

  for (const account of DATASET.accounts) {
    await expect(page.getByText(account.name, { exact: true })).toBeVisible();
  }
  await expect(page.getByText('Open', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Closed', { exact: true })).toBeVisible();
  await expect(page.getByTestId('list-pagination')).toBeVisible();
}

export async function prepareAccountsListEmpty(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Bank Accounts', exact: true })).toBeVisible();
  await expect(page.getByText('No bank accounts found')).toBeVisible();
  await expect(
    page.getByText('Get started by adding your first bank account.'),
  ).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add new bank account' })).toBeVisible();
}

export async function prepareAccountsListLoading(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Bank Accounts', exact: true })).toBeVisible();
  expect(await page.locator('.MuiSkeleton-rounded').count()).toBe(5);
  await expect(page.getByRole('button', { name: 'Add new' })).toHaveCount(0);
}

export async function prepareAccountsListFilteredNoResults(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Bank Accounts', exact: true })).toBeVisible();
  await addTextFilter(page, 'NoSuchAccount');
  await expect(page.getByRole('button', { name: 'Clear all' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add new' })).toBeVisible();
  await expect(page.getByText('No items found')).toBeVisible();
  await expect(page.getByText('Get started by adding your first item')).toBeVisible();
  await expect(page.getByTestId('list-pagination')).toBeVisible();
}

export async function prepareAccountsListFilterBuilderOpen(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Bank Accounts', exact: true })).toBeVisible();
  const popover = page.locator('.MuiPopover-root');
  await page.getByRole('button', { name: 'Add filter' }).click();
  await expect(popover.getByRole('heading', { name: 'Property' })).toBeVisible();
  await expect(popover.locator('input[placeholder="Search properties..."]')).toBeVisible();
  await expect(popover.getByRole('button', { name: 'Search', exact: true })).toBeVisible();
  await expect(popover.getByRole('button', { name: 'Currency', exact: true })).toBeVisible();
  await expect(popover.getByRole('button', { name: 'Closed at', exact: true })).toBeVisible();
}

// ---------------------------------------------------------------------------
// Accounts record
// ---------------------------------------------------------------------------

const VALID_ACCOUNT_NUMBER = 'PL12 1234 1234 1234 1234 1234 1234';

async function fillValidAccountRecord(page: Page): Promise<void> {
  await page.locator('input[name="number"]').fill(VALID_ACCOUNT_NUMBER);
  await page.locator('input[name="name"]').fill('Test Account');
  await page.locator('textarea[name="description"]').fill('Test description');
  const openedAt = page.locator('input[name="openedAt"]');
  await openedAt.fill('15.01.2025');
  await openedAt.press('Tab');
  await expect(page.getByRole('button', { name: 'Save' })).toBeEnabled();
}

export const beforeAccountsRecordSubmitting = (page: Page) => stubCommandDelayed(page);
export const beforeAccountsRecordCreationFailure = (page: Page) => stubFailedCommands(page);

export async function prepareAccountsRecordDefault(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'New bank account' })).toBeVisible();
  await expect(page.locator('input[name="number"]')).toBeVisible();
  await expect(page.locator('input[name="name"]')).toBeVisible();
  await expect(page.locator('textarea[name="description"]')).toBeVisible();
  await expect(page.locator('#mui-component-select-currency')).toHaveText(CURRENCY_NAMES.PLN);
  await expect(page.locator('input[name="openedAt"]')).toHaveAttribute('placeholder', 'DD.MM.YYYY');
  await expect(page.getByRole('button', { name: 'Save' })).toBeDisabled();
}

export async function prepareAccountsRecordValidationError(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'New bank account' })).toBeVisible();
  await page.locator('input[name="number"]').fill('INVALID');
  await page.locator('input[name="number"]').blur();
  await page.locator('input[name="name"]').fill('ab');
  await page.locator('input[name="name"]').blur();
  await page.locator('textarea[name="description"]').fill('x');
  await page.locator('textarea[name="description"]').blur();
  const openedAt = page.locator('input[name="openedAt"]');
  await openedAt.fill('15.01.2030');
  await openedAt.press('Tab');

  await expect(
    page.getByText(
      'Has to match format XXYY YYYY YYYY YYYY YYYY YYYY YYYY, where X is letter and Y is a number',
    ),
  ).toBeVisible();
  await expect(page.getByText('Has to be at least 3 characters long').first()).toBeVisible();
  await expect(page.getByText('Has to be a date in past')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save' })).toBeDisabled();
}

export async function prepareAccountsRecordSubmitting(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'New bank account' })).toBeVisible();
  await fillValidAccountRecord(page);
  const save = page.getByRole('button', { name: 'Save' });
  await save.click();
  await expect(save).toHaveClass(/MuiButton-loading/);
}

export async function prepareAccountsRecordCreationFailure(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'New bank account' })).toBeVisible();
  await fillValidAccountRecord(page);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Could not create bank account')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'New bank account' })).toBeVisible();
  await expect(page.locator('input[name="name"]')).toHaveValue('Test Account');
}

// ---------------------------------------------------------------------------
// Accounts settings
// ---------------------------------------------------------------------------

export const beforeAccountsSettingsLoading = (page: Page) =>
  holdSingleItem(page, 'bank-accounts', '3');
export const beforeAccountsSettingsError = (page: Page) =>
  stubLoadError(page, 'bank-accounts', '3');
export const beforeAccountsSettingsOperationFailure = (page: Page) => stubFailedCommands(page);

export async function prepareAccountsSettingsDefault(page: Page): Promise<void> {
  await expect(page).toHaveURL(/\/bank-accounts\/3$/);
  await expect(page.getByRole('heading', { name: 'Bank Account Settings' })).toBeVisible();
  await expect(page.getByText(featuredAccount.number, { exact: true })).toBeVisible();
  await expect(page.getByText('Open', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Current Status:', { exact: false })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Name and description' })).toBeVisible();
  await expect(page.locator('input[name="name"]')).toHaveValue(featuredAccount.name);
  await expect(page.locator('textarea[name="description"]')).toHaveValue(
    featuredAccount.description,
  );
  await expect(settingsCard(page, 'Name and description').getByRole('button', { name: 'Save' })).toBeDisabled();
  await expect(page.locator('#mui-component-select-currency')).toHaveText(CURRENCY_NAMES.PLN);
  await expect(page.getByRole('button', { name: 'Change currency' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close account' })).toBeVisible();
}

export async function prepareAccountsSettingsLoading(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Bank Account Settings' })).toBeVisible();
  await expect(page.getByText('Loading bank account...')).toBeVisible();
  await expect(page.locator('.MuiCircularProgress-root')).toBeVisible();
}

export async function prepareAccountsSettingsError(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Bank Account Settings' })).toBeVisible();
  await expect(
    page.getByText('Failed to fetch bank account: Internal Server Error'),
  ).toBeVisible();
}

export async function prepareAccountsSettingsValidationError(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Bank Account Settings' })).toBeVisible();
  await page.locator('input[name="name"]').fill('ab');
  await page.locator('input[name="name"]').blur();
  await expect(page.getByText('Has to be at least 3 characters long')).toBeVisible();
  await expect(settingsCard(page, 'Name and description').getByRole('button', { name: 'Save' })).toBeDisabled();
}

export async function prepareAccountsSettingsConfirmationDialogOpen(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Bank Account Settings' })).toBeVisible();
  await page.getByRole('button', { name: 'Change currency' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByText('Confirm Currency Change')).toBeVisible();
  await expect(
    dialog.getByText(
      'Are you sure you want to change the currency for this bank account? This action may have implications for existing transactions.',
    ),
  ).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Change Currency' })).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeVisible();
}

export async function prepareAccountsSettingsCurrencyEditingEnabled(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Bank Account Settings' })).toBeVisible();
  await page.getByRole('button', { name: 'Change currency' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Change Currency' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.locator('#mui-component-select-currency')).toHaveText(CURRENCY_NAMES.PLN);
  await expect(page.locator('#mui-component-select-currency')).not.toHaveAttribute(
    'aria-disabled',
    'true',
  );
  await expect(page.getByRole('button', { name: 'Change currency' })).toHaveCount(0);
  await expect(settingsCard(page, 'Currency').getByRole('button', { name: 'Save' })).toBeDisabled();
}

export async function prepareAccountsSettingsCloseDateEnabled(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Bank Account Settings' })).toBeVisible();
  await page.getByRole('button', { name: 'Close account' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByText('Confirm Bank Account Closure')).toBeVisible();
  await dialog.getByRole('button', { name: 'Confirm' }).click();
  await expect(dialog).toBeHidden();
  const closeDate = page.locator('input[name="closeInstant"]');
  await expect(closeDate).toBeEnabled();
  await expect(settingsCard(page, 'Timeline').getByRole('button', { name: 'Save' })).toBeDisabled();
}

export async function prepareAccountsSettingsOperationFailure(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Bank Account Settings' })).toBeVisible();
  await page.locator('input[name="name"]').fill('Everyday Checking Renamed');
  await page.locator('input[name="name"]').blur();
  await settingsCard(page, 'Name and description').getByRole('button', { name: 'Save' }).click();
  await expect(
    page.getByText('Could not correct bank account name and description'),
  ).toBeVisible();
}

// ---------------------------------------------------------------------------
// Wallets list
// ---------------------------------------------------------------------------

export const beforeWalletsListEmpty = (page: Page) => stubEmptyList(page, 'wallets');
export const beforeWalletsListLoading = (page: Page) => holdListLoading(page, 'wallets');
export const beforeWalletsListFilteredNoResults = (page: Page) =>
  stubFilteredEmptyList(page, 'wallets');

export async function prepareWalletsListDefault(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Wallets', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add new' })).toBeVisible();

  for (const wallet of DATASET.wallets) {
    await expect(page.getByText(wallet.name, { exact: true })).toBeVisible();
  }
  await expect(page.getByText('In use', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Not in use', { exact: true }).first()).toBeVisible();
  await expect(page.getByTestId('list-pagination')).toBeVisible();
}

export async function prepareWalletsListEmpty(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Wallets', exact: true })).toBeVisible();
  await expect(page.getByText('No wallets found')).toBeVisible();
  await expect(page.getByText('Get started by adding your first wallet.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add new wallet' })).toBeVisible();
}

export async function prepareWalletsListLoading(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Wallets', exact: true })).toBeVisible();
  expect(await page.locator('.MuiSkeleton-rounded').count()).toBe(5);
  await expect(page.getByRole('button', { name: 'Add new' })).toHaveCount(0);
}

export async function prepareWalletsListFilteredNoResults(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Wallets', exact: true })).toBeVisible();
  await addTextFilter(page, 'NoSuchWallet');
  await expect(page.getByRole('button', { name: 'Clear all' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add new' })).toBeVisible();
  await expect(page.getByText('No items found')).toBeVisible();
  await expect(page.getByText('Get started by adding your first item')).toBeVisible();
  await expect(page.getByTestId('list-pagination')).toBeVisible();
}

export async function prepareWalletsListFilterBuilderOpen(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Wallets', exact: true })).toBeVisible();
  const popover = page.locator('.MuiPopover-root');
  await page.getByRole('button', { name: 'Add filter' }).click();
  await expect(popover.getByRole('heading', { name: 'Property' })).toBeVisible();
  await expect(popover.locator('input[placeholder="Search properties..."]')).toBeVisible();
  await expect(popover.getByRole('button', { name: 'Search', exact: true })).toBeVisible();
  await expect(popover.getByRole('button', { name: 'Currency', exact: true })).toBeVisible();
  await expect(popover.getByRole('button', { name: 'Closed at', exact: true })).toHaveCount(0);
}

// ---------------------------------------------------------------------------
// Wallets record
// ---------------------------------------------------------------------------

export const beforeWalletsRecordSubmitting = (page: Page) => {
  stubWalletCurrencies(page);
  stubCommandDelayed(page);
};
export const beforeWalletsRecordUnavailableCurrency = (page: Page) => stubWalletCurrencies(page);
export const beforeWalletsRecordCreationFailure = (page: Page) => {
  stubWalletCurrencies(page);
  stubFailedCommands(page);
};

async function fillValidWalletRecord(page: Page): Promise<void> {
  await page.locator('input[name="name"]').fill('Test Wallet');
  await page.locator('#mui-component-select-currency').click();
  await page.getByRole('option', { name: /Polski złoty/ }).click();
  const start = page.locator('input[name="usageTimeline.intervals.0.startInstant"]');
  const end = page.locator('input[name="usageTimeline.intervals.0.endInstant"]');
  await start.fill('01.01.2025');
  await start.press('Tab');
  await end.fill('01.06.2025');
  await end.press('Tab');
  await expect(page.getByRole('button', { name: 'Save' })).toBeEnabled();
}

export async function prepareWalletsRecordDefault(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'New wallet' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'General information' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Usage timeline' })).toBeVisible();
  await expect(page.locator('input[name="name"]')).toBeVisible();
  await expect(page.locator('#mui-component-select-currency')).toBeEnabled();
  await expect(page.getByText('Usage interval 1', { exact: true }).first()).toBeVisible();
  await expect(
    page.locator('input[name="usageTimeline.intervals.0.startInstant"]'),
  ).toBeVisible();
  await expect(
    page.locator('input[name="usageTimeline.intervals.0.endInstant"]'),
  ).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add Interval' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save' })).toBeDisabled();
}

export async function prepareWalletsRecordValidationError(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'New wallet' })).toBeVisible();
  await page.locator('input[name="name"]').fill('ab');
  await page.locator('input[name="name"]').blur();
  await expect(page.getByText('Has to be at least 3 characters long').first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save' })).toBeDisabled();
}

export async function prepareWalletsRecordSubmitting(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'New wallet' })).toBeVisible();
  await fillValidWalletRecord(page);
  const save = page.getByRole('button', { name: 'Save' });
  await save.click();
  await expect(save).toHaveClass(/MuiButton-loading/);
}

export async function prepareWalletsRecordUnavailableCurrency(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'New wallet' })).toBeVisible();
  await expect(page.locator('#mui-component-select-currency')).toBeEnabled();
  await page.locator('#mui-component-select-currency').click();
  await expect(
    page.getByRole('option', { name: 'Polski złoty' }).and(page.locator('[aria-disabled="true"]')),
  ).toHaveCount(0);
  await expect(page.getByRole('option', { name: 'Dolar amerykański (already taken)' })).toHaveAttribute(
    'aria-disabled',
    'true',
  );
  await expect(page.getByRole('option', { name: 'Euro (already taken)' })).toHaveAttribute(
    'aria-disabled',
    'true',
  );
}

export async function prepareWalletsRecordCreationFailure(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'New wallet' })).toBeVisible();
  await fillValidWalletRecord(page);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Could not create wallet')).toBeVisible();
  await expect(page.locator('input[name="name"]')).toHaveValue('Test Wallet');
}

// ---------------------------------------------------------------------------
// Wallets settings
// ---------------------------------------------------------------------------

export const beforeWalletsSettingsLoading = (page: Page) =>
  holdSingleItem(page, 'wallets', '1');
export const beforeWalletsSettingsError = (page: Page) =>
  stubLoadError(page, 'wallets', '1');
export const beforeWalletsSettingsOperationFailure = (page: Page) => stubFailedCommands(page);

export async function prepareWalletsSettingsDefault(page: Page): Promise<void> {
  await expect(page).toHaveURL(/\/wallets\/1$/);
  await expect(page.getByRole('heading', { name: 'Wallet Settings' })).toBeVisible();
  await expect(page.getByText(featuredWallet.name, { exact: true })).toBeVisible();
  await expect(page.getByText('In use', { exact: true }).first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Name' })).toBeVisible();
  await expect(page.locator('input[name="name"]')).toHaveValue(featuredWallet.name);
  await expect(settingsCard(page, 'Name').getByRole('button', { name: 'Save' })).toBeDisabled();
  await expect(page.locator('#mui-component-select-currency')).toHaveText(CURRENCY_NAMES.PLN);
  await expect(page.getByRole('button', { name: 'Change currency' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Usage Timeline' })).toBeVisible();
  await expect(page.getByText('Usage interval 1', { exact: true }).first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Change timeline' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Danger Zone' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Remove Wallet' })).toBeVisible();
}

export async function prepareWalletsSettingsLoading(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Wallet Settings' })).toBeVisible();
  await expect(page.getByText('Loading wallet...')).toBeVisible();
  await expect(page.locator('.MuiCircularProgress-root')).toBeVisible();
}

export async function prepareWalletsSettingsError(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Wallet Settings' })).toBeVisible();
  await expect(page.getByText('Failed to fetch wallet: Internal Server Error')).toBeVisible();
}

export async function prepareWalletsSettingsValidationError(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Wallet Settings' })).toBeVisible();
  await page.locator('input[name="name"]').fill('ab');
  await page.locator('input[name="name"]').blur();
  await expect(page.getByText('Has to be at least 3 characters long')).toBeVisible();
  await expect(settingsCard(page, 'Name').getByRole('button', { name: 'Save' })).toBeDisabled();
}

export async function prepareWalletsSettingsConfirmationDialogOpen(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Wallet Settings' })).toBeVisible();
  await page.getByRole('button', { name: 'Change currency' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByText('Confirm Currency Change')).toBeVisible();
  await expect(
    dialog.getByText(
      'Are you sure you want to change the currency for this wallet? This action may have implications for existing transactions.',
    ),
  ).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Change Currency' })).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeVisible();
}

export async function prepareWalletsSettingsCurrencyEditingEnabled(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Wallet Settings' })).toBeVisible();
  await page.getByRole('button', { name: 'Change currency' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Change Currency' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.locator('#mui-component-select-currency')).toHaveText(CURRENCY_NAMES.PLN);
  await expect(page.locator('#mui-component-select-currency')).not.toHaveAttribute(
    'aria-disabled',
    'true',
  );
  await expect(page.getByRole('button', { name: 'Change currency' })).toHaveCount(0);
  await expect(settingsCard(page, 'Currency').getByRole('button', { name: 'Save' })).toBeDisabled();
}

export async function prepareWalletsSettingsTimelineEditingEnabled(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Wallet Settings' })).toBeVisible();
  await page.getByRole('button', { name: 'Change timeline' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByText('Confirm Timeline Change')).toBeVisible();
  await dialog.getByRole('button', { name: 'Change Timeline' }).click();
  await expect(dialog).toBeHidden();
  await expect(
    page.locator('input[name="usageTimeline.intervals.0.startInstant"]'),
  ).toBeEnabled();
  await expect(page.getByRole('button', { name: 'Add Interval' })).toBeEnabled();
  await expect(page.getByRole('button', { name: 'Change timeline' })).toHaveCount(0);
  await expect(
    settingsCard(page, 'Usage Timeline').getByRole('button', { name: 'Save' }),
  ).toBeDisabled();
}

export async function prepareWalletsSettingsOperationFailure(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Wallet Settings' })).toBeVisible();
  await page.locator('input[name="name"]').fill('Everyday Wallet Renamed');
  await page.locator('input[name="name"]').blur();
  await settingsCard(page, 'Name').getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Could not correct wallet name')).toBeVisible();
}

// ---------------------------------------------------------------------------
// Expense taxonomy list
// ---------------------------------------------------------------------------

export const beforeTaxonomyEmpty = (page: Page) => stubTaxonomyEmpty(page);
export const beforeTaxonomyLoading = (page: Page) => stubHoldTaxonomyLoading(page);

export async function prepareTaxonomyDefault(page: Page): Promise<void> {
  await assertTaxonomyGroups(page);
  await expect(page.getByRole('button', { name: 'Add Group' })).toBeVisible();
  await expect(page.getByText('Select a group or category to edit.')).toBeVisible();
  await expect(page.locator('[data-node-type="CATEGORY"]')).toHaveCount(0);
}

export async function prepareTaxonomyEmpty(page: Page): Promise<void> {
  await expect(
    page.getByRole('heading', { name: 'Expense Taxonomy', level: 5 }),
  ).toBeVisible();
  await expect(page.getByTestId('hierarchy-panel')).toBeVisible();
  await expect(page.getByTestId('details-panel')).toBeVisible();
  await expect(page.getByText('No taxonomy groups')).toBeVisible();
  await expect(page.getByText('Select a group or category to edit.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add Group' })).toBeVisible();
}

export async function prepareTaxonomyLoading(page: Page): Promise<void> {
  await expect(
    page.getByRole('heading', { name: 'Expense Taxonomy', level: 5 }),
  ).toBeVisible();
  await expect(page.getByText('Loading taxonomy...')).toBeVisible();
  await expect(page.locator('.MuiCircularProgress-root')).toBeVisible();
  await expect(page.getByText('Select a group or category to edit.')).toBeVisible();
}

export async function prepareTaxonomyNodeSelected(page: Page): Promise<void> {
  await assertTaxonomyGroups(page);
  await selectFeaturedCategory(page);
}

export async function prepareTaxonomyNewGroupForm(page: Page): Promise<void> {
  await assertTaxonomyGroups(page);
  await page.getByRole('button', { name: 'Add Group' }).click();
  const details = page.getByTestId('details-panel');
  await expect(details.getByText('New Group')).toBeVisible();
  await expect(details.getByRole('button', { name: 'Create' })).toBeVisible();
  await expect(details.getByRole('button', { name: 'Cancel' })).toBeVisible();
}

export async function prepareTaxonomyNewCategoryForm(page: Page): Promise<void> {
  await assertTaxonomyGroups(page);
  await expandFeaturedGroup(page);
  // Each group has an "Add Category" button; Housing is first, Food & Dining second.
  await page.getByRole('button', { name: 'Add Category' }).nth(1).click();
  const details = page.getByTestId('details-panel');
  await expect(details.getByText('New Category')).toBeVisible();
  await expect(details.getByText('Food & Dining', { exact: true })).toBeVisible();
  await expect(details.getByText('Applicability Timeline')).toBeVisible();
  await expect(details.getByRole('button', { name: 'Create' })).toBeVisible();
  await expect(details.getByRole('button', { name: 'Cancel' })).toBeVisible();
}

export async function prepareTaxonomyTimelineEditing(page: Page): Promise<void> {
  await assertTaxonomyGroups(page);
  await selectFeaturedCategory(page);
  await page.getByRole('button', { name: 'Edit Timeline' }).click();
  const details = page.getByTestId('details-panel');
  await expect(details.getByText('Applicability interval 1').first()).toBeVisible();
  await expect(details.getByRole('button', { name: 'Add Interval' })).toBeVisible();
  await expect(details.getByRole('button', { name: 'Save Timeline' })).toBeVisible();
  await expect(details.getByRole('button', { name: 'Cancel' })).toBeVisible();
}

export async function prepareTaxonomyValidationError(page: Page): Promise<void> {
  await assertTaxonomyGroups(page);
  await selectFeaturedCategory(page);
  await page.getByTestId('name-input').fill('');
  await page.getByTestId('name-input').blur();
  await expect(page.getByTestId('details-panel').getByText('Name is required').first()).toBeVisible();
  await expect(page.getByTestId('details-panel').getByRole('button', { name: 'Save' })).toBeDisabled();
}

export async function prepareTaxonomyUnsavedChangesDialog(page: Page): Promise<void> {
  await assertTaxonomyGroups(page);
  await selectFeaturedCategory(page);
  await page.getByTestId('name-input').fill('Groceries edited');
  await page
    .locator('[data-testid="taxonomy-node-row"][data-node-name="Housing"][data-node-type="GROUP"]')
    .click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', { name: 'Unsaved Changes' })).toBeVisible();
  await expect(
    dialog.getByText('You have unsaved changes. If you leave, they will be discarded.'),
  ).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Discard' })).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeVisible();
}

// ---------------------------------------------------------------------------
// State-aware scroll cleanup
// ---------------------------------------------------------------------------

/** Align the top of an element just below the sticky app bar. */
async function scrollElementToTop(locator: Locator, offset = 72): Promise<void> {
  await locator.evaluate((element, margin) => {
    const top = element.getBoundingClientRect().top + window.scrollY - margin;
    window.scrollTo(0, Math.max(0, top));
  }, offset);
}

export async function scrollDetailsPanelToTop(page: Page): Promise<void> {
  await scrollElementToTop(page.getByTestId('details-panel'));
}

export async function scrollSettingsCardToTop(
  page: Page,
  heading: string,
): Promise<void> {
  await scrollElementToTop(settingsCard(page, heading));
}

export async function scrollToBottom(page: Page): Promise<void> {
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
}
