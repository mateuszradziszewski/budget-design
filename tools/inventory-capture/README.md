# Inventory Capture

On-demand Playwright capture tool that seeds a realistic dataset into a running
Budget stack and refreshes the 138 inventory screenshots (46 documented states
across 8 screens, each at 3 viewports).

The tool is intentionally independent from `budget-e2e`: it has its own
`package.json`, TypeScript config, seed data, and selectors. It never starts or
stops the application stack and never wipes databases.

Which states to capture, and when to avoid duplicating component states across
screens, is decided in
[`inventory/AGENTS.md → Screen states`](../../inventory/AGENTS.md#screen-states).
The tool applies the same policy to the screenshot set it refreshes.

## Requirements

- Node.js 20 or higher
- Budget stack already running (backend `http://localhost:8080`, frontend
  `http://localhost:5173` by default)
- Chromium for Playwright (`npx playwright install chromium` if not already
  available)

## Install

```bash
cd budget-design/tools/inventory-capture
npm install
```

## Usage

Run from `budget-design/tools/inventory-capture`:

```bash
npx tsx src/cli.ts
```

On Windows PowerShell, `npx tsx src/cli.ts` is preferred over `npm run capture`
because npm may strip or consume flags.

This seeds/validates the realistic dataset, then writes all 8 screens at all
three viewports to `budget-design/inventory/application/screens/`.

### Options

| Option | Description |
|---|---|
| `--screen <id>` | Capture only the selected screen(s). Repeatable or comma-separated. Available: `app-shell`, `accounts-list`, `accounts-record`, `accounts-settings`, `wallets-list`, `wallets-record`, `wallets-settings`, `expense-taxonomy-list`. |
| `--state <slug>` | Capture only the selected state(s). Repeatable or comma-separated. Use `default` for the default state. Available: `default`, `empty`, `loading`, `filtered-no-results`, `filter-builder-open`, `validation-error`, `submitting`, `creation-failure`, `error`, `confirmation-dialog-open`, `currency-editing-enabled`, `close-date-enabled`, `timeline-editing-enabled`, `operation-failure`, `unavailable-currency`, `node-selected`, `new-group-form`, `new-category-form`, `timeline-editing`, `unsaved-changes-dialog`, `navigation-drawer-open`. |
| `--viewport <name>` | Capture only the selected viewport. Repeatable or comma-separated. Available: `desktop` (1440×900), `tablet` (834×1112), `mobile` (390×844). |
| `--out <dir>` | Write captures under `<dir>` using the same relative paths instead of overwriting `inventory/`. Use this to stage and inspect captures first. |
| `--reset-taxonomy` | Remove the existing expense taxonomy and reseed it. Only taxonomy is reset; bank accounts and wallets are never deleted. |
| `--frontend-url <url>` | Frontend URL (default: `BASE_URL` or `http://localhost:5173`). |
| `--backend-url <url>` | Backend URL (default: `BACKEND_URL` or `http://localhost:8080`). |
| `-h`, `--help` | Show CLI help. |

### Examples

```bash
# Capture everything (46 states × 3 viewports = 138 screenshots)
npx tsx src/cli.ts

# Capture one screen at one viewport
npx tsx src/cli.ts --screen accounts-settings --viewport mobile

# Stage all captures for visual inspection without touching inventory/
npx tsx src/cli.ts --out ./capture-staging

# Capture specific states of a screen
npx tsx src/cli.ts --screen accounts-record --state default,validation-error,submitting,creation-failure

# Recover from an incompatible pre-existing taxonomy
npx tsx src/cli.ts --reset-taxonomy
```

## Seeded dataset

The seed is defined in `src/seed/dataset.ts` and applied through backend commands
(`POST /api/commands`). After each command the tool polls the read models until
the projection catches up; it does not use fixed sleeps.

- **Bank accounts (6):** Business Checking (PLN), European Savings (EUR),
  Everyday Checking (PLN, featured in account settings), Household Joint (PLN),
  Old Student Account (PLN, opened 2019 and closed 2025-06-30), US Dollar
  Savings (USD).
- **Wallets (3):** Everyday Wallet (PLN, in use on the frozen clock), Savings Pot
  (USD, in use), Travel Fund (EUR, not in use).
- **Expense taxonomy (5 groups, 13 categories):** Housing, Food & Dining,
  Transport, Health & Fitness, Entertainment. `Food & Dining` > `Groceries` is
  expanded and selected in the taxonomy capture. Each category has a realistic
  description, essential flag, and applicability timeline.

Wallet status and date rendering are evaluated at a frozen browser clock of
`2026-12-16T10:00:00.000Z`, so `In use`/`Not in use` chips and date fields stay
stable across runs.

## Safety and preflight

Before making any changes, the tool validates existing backend data against the
expected dataset:

- Every existing bank account must belong to the expected set and match its
  seeded fields; account open/closed state is reconciled automatically.
- Every existing wallet must belong to the expected set and match its seeded
  name, currency, and usage timeline.
- The expense taxonomy must either be empty, exactly match the expected
  taxonomy, or be reset with `--reset-taxonomy`.

Any unexpected or conflicting data aborts the run with operator guidance. The
tool never deletes bank accounts or wallets, and never wipes databases. Use a
dedicated local/test database. For a clean local slate, stop the stack, run
`.dev/scripts/budget-dev reset-db` (destructive), then
`.dev/scripts/budget-dev start-stack` and `.dev/scripts/budget-dev init-db`.

An existing exact dataset is idempotent: a second run reports no seed changes
and only refreshes screenshots.

## Backend isolation for non-default states

Empty, Loading, Error, Submitting, Failure, and other non-default states use
browser-scoped Playwright route overrides to stub backend responses:

- **`abortRoute`** cancels requests at the browser network layer (used for
  command failure states like `creation-failure` and `operation-failure`), so
  commands never reach the backend.
- **`stubCommandDelayed`** holds command requests for 500 ms then responds with
  a fake success (used for `submitting` states), so the loading spinner is
  visible. The capture tool waits for the delayed response before closing the
  page, ensuring the command never reaches the backend.
- **`fulfillRoute`** returns mocked JSON (used for empty/loading lists and
  read-model errors).
- **`holdRoute`** keeps requests pending indefinitely (used for taxonomy loading
  and list loading states).

These overrides are scoped to the individual page and do not leak across
captures. The tool never deletes or modifies backend data to achieve non-default
states.

## Determinism and assertions

For each capture the tool:

1. Creates a light-scheme, `en-US`, UTC, DPR 1 browser context with the standard
   viewport dimensions.
2. Freezes the browser clock and blocks web font requests.
3. Injects CSS after navigation that disables animations and transitions.
4. Prepares the screen through real UI interactions and asserts that seeded
   data, status chips, and expected controls are visible.
5. Clears focus, scrolls to the top, moves the mouse to a neutral corner, and
   takes a viewport (`fullPage: false`) screenshot with animations disabled and
   the caret hidden.

Each viewport is captured in a dedicated browser instance for clean isolation.

## Captured screens

| Screen ID | States | Inventory output (under `inventory/`) |
|---|---|---|
| `app-shell` | default, navigation-drawer-open | `application/screens/shell/app-shell/screenshots/app-shell.screenshot-{viewport}.png` |
| `accounts-list` | default, empty, loading, filtered-no-results, filter-builder-open | `application/screens/accounts/list/screenshots/accounts-list.screenshot-{viewport}.png` |
| `accounts-record` | default, validation-error, submitting, creation-failure | `application/screens/accounts/record/screenshots/accounts-record.screenshot-{viewport}.png` |
| `accounts-settings` | default, loading, error, validation-error, confirmation-dialog-open, currency-editing-enabled, close-date-enabled, operation-failure | `application/screens/accounts/settings/screenshots/accounts-settings.screenshot-{viewport}.png` |
| `wallets-list` | default, empty, loading, filtered-no-results, filter-builder-open | `application/screens/wallets/list/screenshots/wallets-list.screenshot-{viewport}.png` |
| `wallets-record` | default, validation-error, submitting, unavailable-currency, creation-failure | `application/screens/wallets/record/screenshots/wallets-record.screenshot-{viewport}.png` |
| `wallets-settings` | default, loading, error, validation-error, confirmation-dialog-open, currency-editing-enabled, timeline-editing-enabled, operation-failure | `application/screens/wallets/settings/screenshots/wallets-settings.screenshot-{viewport}.png` |
| `expense-taxonomy-list` | default, empty, loading, node-selected, new-group-form, new-category-form, timeline-editing, validation-error, unsaved-changes-dialog | `application/screens/expense-taxonomy/list/screenshots/expenseTaxonomy-list.screenshot-{viewport}.png` |

Each screen is captured at `desktop`, `tablet`, and `mobile` (138 PNGs total).

## Type checking

```bash
npm run typecheck
```
