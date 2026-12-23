# Accounts Settings

- ID: `accounts.settings`
- Purpose: Edit settings of a single bank account — rename, change currency, view timeline, close/reopen.
- States: Default, Dirty Form, Saving, Error

## Components

- [`app.sidebar`](../../components/application/sidebar.md#app-sidebar)
- [`mui.paper`](../../components/mui/paper.md#paper)
- [`mui.textField`](../../components/mui/text-field.md#text-field)
- [`mui.select`](../../components/mui/select.md#select)
- [`mui.dialog`](../../components/mui/dialog.md#dialog)
- [`mui.button`](../../components/mui/button.md#button)

## Interactions

- Rename / change currency: inline form with dialog confirmation.
- Close account: destructive action requiring confirmation dialog.

## Implementation

- Source: `budget-frontend/src/features/bank-accounts/`
