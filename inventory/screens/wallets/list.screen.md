# Wallets List

- ID: `wallets.list`
- Purpose: Displays the user's wallets with balances and usage summary. Each row links to wallet settings.
- Layout: [`layout.main`](../layouts/main.layout.md#layout-main)
- States: Default, Empty, Loading, Error

## Components

- [`app.sidebar`](../../components/application/sidebar.component.md#app-sidebar)
- [`mui.typography`](../../components/mui/typography.component.md#typography)
- [`mui.button`](../../components/mui/button.component.md#button)
- [`mui.listItem`](../../components/mui/list-item.component.md#list-item)

## Screenshots

### Desktop (1440×900)

![Wallets list - desktop](./list-desktop.png)

### Tablet (834×1112)

![Wallets list - tablet](./list-tablet.png)

### Mobile (390×844)

![Wallets list - mobile](./list-mobile.png)

## Interactions

- Create wallet: [`flow.wallets.create`](../../flows/wallets/create.flow.md#create-wallet)
- Navigate to settings: click wallet row → [`wallets.settings`](../wallets/settings.screen.md#wallets-settings)

## Implementation

- Source: `budget-frontend/src/features/wallets/`
