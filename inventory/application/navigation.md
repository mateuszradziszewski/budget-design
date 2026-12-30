# Application Navigation

## Overview

The Budget application uses a persistent layout with a top app bar and a navigation sidebar. The sidebar provides primary navigation between functional areas; the app bar provides the navigation toggle, application branding, and theme mode toggle. Feature screens render in the shared content region of the layout.

## Primary Navigation

### Sidebar

- Component: [`app.component.sidebar`](../design_system/custom/sidebar.component.md#sidebar)
- Purpose: Primary application navigation between functional areas.
- Items:
  - **Main items** (section header)
    - Dashboard → no dedicated screen exists
  - *(divider)*
  - **Settings** (section header)
    - Bank Accounts → [`app.screen.accounts.list`](./screens/accounts/accounts-list.screen.md#accounts-list)
    - Wallets → [`app.screen.wallets.list`](./screens/wallets/wallets-list.screen.md#wallets-list)
    - Expense Taxonomy → [`app.screen.expense-taxonomy.list`](./screens/expense-taxonomy/expenseTaxonomy-list.screen.md#expense-taxonomy-list)

## Secondary Navigation

The content region shows a breadcrumb trail rooted at "Dashboard" followed by the active section, for example "Dashboard / Bank Accounts" and "Dashboard / Wallets".

## Contextual Navigation

- From an account list row → [`app.screen.accounts.settings`](./screens/accounts/accounts-settings.screen.md#accounts-settings)
- From the accounts list "Add new" action or empty-state CTA → [`app.screen.accounts.record`](./screens/accounts/accounts-record.screen.md#accounts-record); successful creation returns to [`app.screen.accounts.list`](./screens/accounts/accounts-list.screen.md#accounts-list)
- From a wallet list row → [`app.screen.wallets.settings`](./screens/wallets/wallets-settings.screen.md#wallets-settings)
- From the wallets list "Add new" action or empty-state CTA → [`app.screen.wallets.record`](./screens/wallets/wallets-record.screen.md#wallets-record); successful creation and wallet removal return to [`app.screen.wallets.list`](./screens/wallets/wallets-list.screen.md#wallets-list)
- From an expense taxonomy hierarchy node → details panel (master-detail within [`app.screen.expense-taxonomy.list`](./screens/expense-taxonomy/expenseTaxonomy-list.screen.md#expense-taxonomy-list))

## Navigation Behavior

- The active navigation item is visually highlighted in the sidebar.
- Desktop (1440×900): the sidebar is shown expanded alongside the content.
- Tablet (834×1112): the sidebar is shown as a collapsed icon-only rail; the app bar includes a navigation toggle.
- Mobile (390×844): the sidebar is hidden by default; the app bar navigation toggle opens the navigation as an overlay.
- The active item follows the current functional area, including nested detail screens such as an account or wallet settings screen.
- Navigation uses standard browser history; Back and Forward move between visited screens.

## Navigation-to-Screen Mapping

| Navigation item | Stable screen ID |
|---|---|
| Dashboard | No dedicated screen |
| Bank Accounts | [`app.screen.accounts.list`](./screens/accounts/accounts-list.screen.md#accounts-list) |
| Wallets | [`app.screen.wallets.list`](./screens/wallets/wallets-list.screen.md#wallets-list) |
| Expense Taxonomy | [`app.screen.expense-taxonomy.list`](./screens/expense-taxonomy/expenseTaxonomy-list.screen.md#expense-taxonomy-list) |
