# Wallets Settings

- ID: `app.screen.wallets.settings`
- Purpose: Edit settings of a single wallet — name, currency, usage timeline — and remove the wallet.
- Layout: [`app.layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default (In use or Not in use), Loading, Error, Validation Error, Confirmation Dialog Open

## Components

- [`mui.component.typography`](../../../3rd_party/mui/typography.component.md#typography)
- [`mui.component.chip`](../../../3rd_party/mui/chip.component.md#chip)
- [`mui.component.paper`](../../../3rd_party/mui/paper.component.md#paper)
- [`mui.component.textField`](../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.component.select`](../../../3rd_party/mui/select.component.md#select)
- [`mui.component.dialog`](../../../3rd_party/mui/dialog.component.md#dialog)
- [`mui.component.button`](../../../3rd_party/mui/button.component.md#button)

## Screenshots

### Desktop (1440×900)

![Wallets settings - desktop](./wallets-settings.screenshot-desktop.png)

### Tablet (834×1112)

![Wallets settings - tablet](./wallets-settings.screenshot-tablet.png)

### Mobile (390×844)

![Wallets settings - mobile](./wallets-settings.screenshot-mobile.png)

## Interactions

- Rename wallet: [`app.flow.wallets.rename`](../../flows/wallets/wallets-rename.flow.md#rename-wallet)
- Change currency: "Change currency" opens a confirmation dialog; confirming enables the currency select and replaces the button with Save.
- Change usage timeline: "Change timeline" opens a confirmation dialog; confirming enables the timeline editor and replaces the button with Save.
- Remove wallet: [`app.flow.wallets.remove`](../../flows/wallets/wallets-remove.flow.md#remove-wallet)

## Implementation

- Source: `budget-frontend/src/application/features/wallet_management/pages/settings/wallet_settings_page.tsx`
