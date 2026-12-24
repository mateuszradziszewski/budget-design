# Wallets List

- ID: `app.screen.wallets.list`
- Purpose: Displays the user's wallets with currency and usage status. Each row links to wallet settings; the Add new action opens the wallet record form.
- Layout: [`app.layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default, Empty, Loading

## Components

- [`mui.component.typography`](../../../3rd_party/mui/typography.component.md#typography)
- [`mui.component.button`](../../../3rd_party/mui/button.component.md#button)
- [`mui.component.listItem`](../../../3rd_party/mui/list-item.component.md#list-item)
- [`mui.component.chip`](../../../3rd_party/mui/chip.component.md#chip)

## Screenshots

### Desktop (1440×900)

![Wallets list - desktop](./wallets-list.screenshot-desktop.png)

### Tablet (834×1112)

![Wallets list - tablet](./wallets-list.screenshot-tablet.png)

### Mobile (390×844)

![Wallets list - mobile](./wallets-list.screenshot-mobile.png)

## Interactions

- Create wallet: click "Add new" in the list header or "Add new wallet" in the empty state → [`app.flow.wallets.create`](../../flows/wallets/wallets-create.flow.md#create-wallet)
- Navigate to settings: click a wallet row → [`app.screen.wallets.settings`](./wallets-settings.screen.md#wallets-settings)

## Implementation

- Source: `budget-frontend/src/application/features/wallet_management/pages/list/`
