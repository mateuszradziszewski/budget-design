# Wallets Settings

- ID: `wallets.settings`
- Purpose: Edit settings of a single wallet — name, currency, usage timeline — and remove the wallet.
- Layout: [`layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default (In use or Not in use), Loading, Error, Validation Error, Confirmation Dialog Open

## Components

- [`mui.typography`](../../../3rd_party/mui/typography.component.md#typography)
- [`mui.chip`](../../../3rd_party/mui/chip.component.md#chip)
- [`mui.paper`](../../../3rd_party/mui/paper.component.md#paper)
- [`mui.textField`](../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.select`](../../../3rd_party/mui/select.component.md#select)
- [`mui.dialog`](../../../3rd_party/mui/dialog.component.md#dialog)
- [`mui.button`](../../../3rd_party/mui/button.component.md#button)

## Screenshots

### Desktop (1440×900)

![Wallets settings - desktop](./settings-desktop.png)

### Tablet (834×1112)

![Wallets settings - tablet](./settings-tablet.png)

### Mobile (390×844)

![Wallets settings - mobile](./settings-mobile.png)

## Interactions

- Rename wallet: [`flow.wallets.rename`](../../flows/wallets/rename.flow.md#rename-wallet)
- Change currency: "Change currency" opens a confirmation dialog; confirming enables the currency select and replaces the button with Save.
- Change usage timeline: "Change timeline" opens a confirmation dialog; confirming enables the timeline editor and replaces the button with Save.
- Remove wallet: [`flow.wallets.remove`](../../flows/wallets/remove.flow.md#remove-wallet)

## Implementation

- Source: `budget-frontend/src/application/features/wallet_management/pages/settings/wallet_settings_page.tsx`
