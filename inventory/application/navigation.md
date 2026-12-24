# Application Navigation

## Overview

The Budget application uses a Toolpad `DashboardLayout` (via `ReactRouterAppProvider`) with a persistent sidebar navigation area and a top app bar. The sidebar provides primary navigation between functional areas; the app bar provides the navigation toggle and application branding. Feature screens render inside the layout's `PageContainer`.

## Primary Navigation

### Sidebar

- Component: [`app.sidebar`](./components/application/sidebar.component.md#sidebar)
- Purpose: Primary application navigation between functional areas.
- Items:
  - **Main items** (section header)
    - Dashboard → no dedicated screen route is defined in `routes.tsx`
  - *(divider)*
  - **Settings** (section header)
    - Bank Accounts → [`accounts.list`](./screens/accounts/list.screen.md#accounts-list)
    - Wallets → [`wallets.list`](./screens/wallets/list.screen.md#wallets-list)
    - Expense Taxonomy → [`expenseTaxonomy.list`](./screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)

## Secondary Navigation

The layout's `PageContainer` renders a breadcrumb trail rooted at "Dashboard" with the active section, for example "Dashboard / Bank Accounts" and "Dashboard / Wallets".

## Contextual Navigation

- From an account list row → [`accounts.settings`](./screens/accounts/settings.screen.md#accounts-settings)
- From the accounts list "Add new" action or empty-state CTA → [`accounts.record`](./screens/accounts/record.screen.md#accounts-record); successful creation returns to [`accounts.list`](./screens/accounts/list.screen.md#accounts-list)
- From a wallet list row → [`wallets.settings`](./screens/wallets/settings.screen.md#wallets-settings)
- From the wallets list "Add new" action or empty-state CTA → [`wallets.record`](./screens/wallets/record.screen.md#wallets-record); successful creation and wallet removal return to [`wallets.list`](./screens/wallets/list.screen.md#wallets-list)
- From an expense taxonomy hierarchy node → details panel (master-detail within [`expenseTaxonomy.list`](./screens/expense-taxonomy/list.screen.md#expense-taxonomy-list))

## Navigation Behavior

- The active navigation item is visually highlighted in the sidebar.
- Desktop (1440×900): the sidebar is shown expanded alongside the content.
- Tablet (834×1112): the sidebar is shown as a collapsed icon-only rail; the app bar includes a navigation toggle.
- Mobile (390×844): the sidebar is hidden by default; the app bar navigation toggle opens the navigation drawer as an overlay.
- Active-state patterns defined in navigation configuration match nested routes for Bank Accounts (`bank-accounts{/:id}*`) and Wallets (`wallets{/:id}*`).
- Browser history: `ReactRouterAppProvider` integrates with React Router so navigation uses standard push/pop history.

## Navigation-to-Screen Mapping

| Navigation item | Stable screen ID |
|---|---|
| Dashboard | No screen route defined in `routes.tsx` |
| Bank Accounts | [`accounts.list`](./screens/accounts/list.screen.md#accounts-list) |
| Wallets | [`wallets.list`](./screens/wallets/list.screen.md#wallets-list) |
| Expense Taxonomy | [`expenseTaxonomy.list`](./screens/expense-taxonomy/list.screen.md#expense-taxonomy-list) |
