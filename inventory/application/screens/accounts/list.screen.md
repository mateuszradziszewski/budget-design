# Accounts List

- ID: `accounts.list`
- Purpose: Displays the user's bank accounts with currency and open/closed status. Each row links to the account settings screen; the Add new action opens the account record form.
- Layout: [`layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default, Empty, Loading

## Components

- [`mui.typography`](../../../3rd_party/mui/typography.component.md#typography)
- [`mui.button`](../../../3rd_party/mui/button.component.md#button)
- [`mui.listItem`](../../../3rd_party/mui/list-item.component.md#list-item)
- [`mui.chip`](../../../3rd_party/mui/chip.component.md#chip)

## Screenshots

### Desktop (1440×900)

![Accounts list - desktop](./list-desktop.png)

### Tablet (834×1112)

![Accounts list - tablet](./list-tablet.png)

### Mobile (390×844)

![Accounts list - mobile](./list-mobile.png)

## Interactions

- Create account: click "Add new" in the list header or "Add new bank account" in the empty state → [`flow.accounts.create`](../../flows/accounts/create.flow.md#create-account)
- Navigate to settings: click an account row → [`accounts.settings`](./settings.screen.md#accounts-settings)

## Implementation

- Source: `budget-frontend/src/application/features/bank_accounts_management/pages/list/`
