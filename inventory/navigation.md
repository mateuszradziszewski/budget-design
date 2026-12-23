# Application Navigation

## Overview

The Budget application uses a persistent sidebar navigation drawer combined with a top app bar. The sidebar provides primary navigation between functional areas; the app bar provides the drawer toggle, application title, and user actions.

## Primary Navigation

### Sidebar

- Component: [`app.sidebar`](./components/application/sidebar.component.md#app-sidebar)
- Purpose: Primary application navigation between functional areas.
- Items:
  - Bank Accounts → [`accounts.list`](./screens/accounts/list.screen.md#accounts-list)
  - Wallets → [`wallets.list`](./screens/wallets/list.screen.md#wallets-list)
  - Expense Taxonomy → [`expenseTaxonomy.list`](./screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)

## Secondary Navigation

Document tabs, breadcrumbs, and other navigation within a screen or functional area.

Not yet inventoried.

## Contextual Navigation

- From an account list row → [`accounts.settings`](./screens/accounts/settings.screen.md#accounts-settings)
- From a wallet list row → [`wallets.settings`](./screens/wallets/settings.screen.md#wallets-settings)
- From expense taxonomy node → details panel (master-detail within [`expenseTaxonomy.list`](./screens/expense-taxonomy/list.screen.md#expense-taxonomy-list))

## Navigation Behavior

- Active item highlighted with `color.primary.light` background.
- Desktop: sidebar permanently expanded (240px).
- Mobile: sidebar temporary overlay, toggled by hamburger button.
- Browser history: standard push/pop navigation.

## Navigation-to-Screen Mapping

| Navigation item | Stable screen ID |
|---|---|
| Bank Accounts | [`accounts.list`](./screens/accounts/list.screen.md#accounts-list) |
| Wallets | [`wallets.list`](./screens/wallets/list.screen.md#wallets-list) |
| Expense Taxonomy | [`expenseTaxonomy.list`](./screens/expense-taxonomy/list.screen.md#expense-taxonomy-list) |
