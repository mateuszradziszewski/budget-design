# Wallets List

- ID: `wallets.list`
- Purpose: Displays the user's wallets with balances and usage summary. Each row links to wallet settings.
- States: Default, Empty, Loading, Error

## Components

- [`app.sidebar`](../../components/application/sidebar.md#app-sidebar)
- [`mui.typography`](../../components/mui/typography.md#typography)
- [`mui.button`](../../components/mui/button.md#button)
- [`mui.listItem`](../../components/mui/list-item.md#list-item)

## Interactions

- Create wallet: [`flow.wallets.create`](../../flows/wallets/create.md#create-wallet)
- Navigate to settings: click wallet row → [`wallets.settings`](../wallets/settings.md#wallets-settings)

## Implementation

- Source: `budget-frontend/src/features/wallets/`
