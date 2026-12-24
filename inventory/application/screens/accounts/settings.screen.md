# Accounts Settings

- ID: `accounts.settings`
- Purpose: Edit settings of a single bank account — name and description, currency, and usage timeline (close or reopen).
- Layout: [`layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default (Open or Closed), Loading, Error, Validation Error, Confirmation Dialog Open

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

![Accounts settings - desktop](./settings-desktop.png)

### Tablet (834×1112)

![Accounts settings - tablet](./settings-tablet.png)

### Mobile (390×844)

![Accounts settings - mobile](./settings-mobile.png)

## Interactions

- Rename account (name and description): [`flow.accounts.rename`](../../flows/accounts/rename.flow.md#rename-bank-account)
- Change currency: "Change currency" opens a confirmation dialog; confirming enables the currency select and replaces the button with Save.
- Close account when open: [`flow.accounts.close`](../../flows/accounts/close.flow.md#close-bank-account)
- Reopen account when closed: [`flow.accounts.reopen`](../../flows/accounts/reopen.flow.md#reopen-bank-account)

## Implementation

- Source: `budget-frontend/src/application/features/bank_accounts_management/pages/settings/bank_account_settings_page.tsx`
