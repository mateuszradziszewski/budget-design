# Accounts Record

- ID: `accounts.record`
- Purpose: Create a new bank account record — name, currency, initial balance, optional timeline.
- Layout: [`layout.main`](../layouts/main.layout.md#layout-main)
- States: Default, Validation Error, Saving, Success

## Components

- [`app.sidebar`](../../components/application/sidebar.component.md#app-sidebar)
- [`mui.paper`](../../components/mui/paper.component.md#paper)
- [`mui.textField`](../../components/mui/text-field.component.md#text-field)
- [`mui.select`](../../components/mui/select.component.md#select)
- [`mui.button`](../../components/mui/button.component.md#button)

## Interactions

- Submit form: [`flow.accounts.create`](../../flows/accounts/create.flow.md#create-account)

## Implementation

- Source: `budget-frontend/src/features/bank-accounts/`
