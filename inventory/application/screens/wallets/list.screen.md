# Wallets List

- ID: `wallets.list`
- Purpose: Displays the user's wallets with currency and usage status. Each row links to wallet settings; the Add new action opens the wallet record form.
- Layout: [`layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default, Empty, Loading

## Components

- [`mui.typography`](../../../3rd_party/mui/typography.component.md#typography)
- [`mui.button`](../../../3rd_party/mui/button.component.md#button)
- [`mui.listItem`](../../../3rd_party/mui/list-item.component.md#list-item)
- [`mui.chip`](../../../3rd_party/mui/chip.component.md#chip)

## Screenshots

### Desktop (1440×900)

![Wallets list - desktop](./list-desktop.png)

### Tablet (834×1112)

![Wallets list - tablet](./list-tablet.png)

### Mobile (390×844)

![Wallets list - mobile](./list-mobile.png)

## Interactions

- Create wallet: click "Add new" in the list header or "Add new wallet" in the empty state → [`flow.wallets.create`](../../flows/wallets/create.flow.md#create-wallet)
- Navigate to settings: click a wallet row → [`wallets.settings`](./settings.screen.md#wallets-settings)

## Implementation

- Source: `budget-frontend/src/application/features/wallet_management/pages/list/`
