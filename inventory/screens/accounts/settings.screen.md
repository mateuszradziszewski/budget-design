# Accounts Settings

- ID: `accounts.settings`
- Purpose: Edit settings of a single bank account — rename, change currency, view timeline, close/reopen.
- Layout: [`layout.main`](../layouts/main.layout.md#layout-main)
- States: Default, Dirty Form, Saving, Error

## Components

- [`app.sidebar`](../../components/application/sidebar.component.md#app-sidebar)
- [`mui.paper`](../../components/mui/paper.component.md#paper)
- [`mui.textField`](../../components/mui/text-field.component.md#text-field)
- [`mui.select`](../../components/mui/select.component.md#select)
- [`mui.dialog`](../../components/mui/dialog.component.md#dialog)
- [`mui.button`](../../components/mui/button.component.md#button)

## Screenshots

*Pending test data — requires at least one bank account in the database.*

## Interactions

- Rename / change currency: inline form with dialog confirmation.
- Close account: destructive action requiring confirmation dialog.

## Implementation

- Source: `budget-frontend/src/features/bank-accounts/`
