# Accounts Record

- ID: `accounts.record`
- Purpose: Create a new bank account record — name, currency, initial balance, optional timeline.
- States: Default, Validation Error, Saving, Success

## Components

- [`app.sidebar`](../../components/application/sidebar.md#app-sidebar)
- [`mui.paper`](../../components/mui/paper.md#paper)
- [`mui.textField`](../../components/mui/text-field.md#text-field)
- [`mui.select`](../../components/mui/select.md#select)
- [`mui.button`](../../components/mui/button.md#button)

## Interactions

- Submit form: [`flow.accounts.create`](../../flows/accounts/create.md#create-account)

## Implementation

- Source: `budget-frontend/src/features/bank-accounts/`
