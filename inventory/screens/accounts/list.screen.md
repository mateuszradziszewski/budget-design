# Accounts List

- ID: `accounts.list`
- Purpose: Displays the user's bank accounts with balances. Each row links to the account settings page; a "Create account" action opens a record form.
- Layout: [`layout.main`](../layouts/main.layout.md#layout-main)
- States: Default, Empty, Loading, Error

## Components

- [`app.sidebar`](../../components/application/sidebar.component.md#app-sidebar)
- [`mui.typography`](../../components/mui/typography.component.md#typography)
- [`mui.button`](../../components/mui/button.component.md#button)
- [`mui.listItem`](../../components/mui/list-item.component.md#list-item)

## Screenshots

### Desktop (1440×900)

![Accounts list - desktop](./list-desktop.png)

### Tablet (834×1112)

![Accounts list - tablet](./list-tablet.png)

### Mobile (390×844)

![Accounts list - mobile](./list-mobile.png)

## Interactions

- Create account: [`flow.accounts.create`](../../flows/accounts/create.flow.md#create-account)
- Navigate to settings: click account row → [`accounts.settings`](../accounts/settings.screen.md#accounts-settings)

## Implementation

- Source: `budget-frontend/src/features/bank-accounts/`
