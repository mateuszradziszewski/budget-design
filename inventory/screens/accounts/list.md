# Accounts List

- ID: `accounts.list`
- Purpose: Displays the user's bank accounts with balances. Each row links to the account settings page; a "Create account" action opens a record form.
- States: Default, Empty, Loading, Error

## Components

- [`app.sidebar`](../../components/application/sidebar.md#app-sidebar)
- [`mui.typography`](../../components/mui/typography.md#typography)
- [`mui.button`](../../components/mui/button.md#button)
- [`mui.listItem`](../../components/mui/list-item.md#list-item)

## Interactions

- Create account: [`flow.accounts.create`](../../flows/accounts/create.md#create-account)
- Navigate to settings: click account row → [`accounts.settings`](../accounts/settings.md#accounts-settings)

## Implementation

- Source: `budget-frontend/src/features/bank-accounts/`
