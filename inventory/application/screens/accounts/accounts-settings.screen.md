# Accounts Settings

- ID: `app.screen.accounts.settings`
- Purpose: Edit settings of a single bank account — name and description, currency, and usage timeline (close or reopen).
- Layout: [`app.layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default (Open or Closed), Loading, Error, Validation Error, Confirmation Dialog Open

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

![Accounts settings - desktop](./accounts-settings.screenshot-desktop.png)

### Tablet (834×1112)

![Accounts settings - tablet](./accounts-settings.screenshot-tablet.png)

### Mobile (390×844)

![Accounts settings - mobile](./accounts-settings.screenshot-mobile.png)

## Interactions

- Rename account (name and description): [`app.flow.accounts.rename`](../../flows/accounts/accounts-rename.flow.md#rename-bank-account)
- Change currency: "Change currency" opens a confirmation dialog; confirming enables the currency select and replaces the button with Save.
- Close account when open: [`app.flow.accounts.close`](../../flows/accounts/accounts-close.flow.md#close-bank-account)
- Reopen account when closed: [`app.flow.accounts.reopen`](../../flows/accounts/accounts-reopen.flow.md#reopen-bank-account)

## Implementation

- Source: `budget-frontend/src/application/features/bank_accounts_management/pages/settings/bank_account_settings_page.tsx`
