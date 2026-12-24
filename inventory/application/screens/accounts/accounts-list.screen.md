# Accounts List

- ID: `app.screen.accounts.list`
- Purpose: Displays the user's bank accounts with currency and open/closed status. Each row links to the account settings screen; the Add new action opens the account record form.
- Layout: [`app.layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default, Empty, Loading

## Components

- [`mui.component.typography`](../../../3rd_party/mui/typography.component.md#typography)
- [`mui.component.button`](../../../3rd_party/mui/button.component.md#button)
- [`mui.component.listItem`](../../../3rd_party/mui/list-item.component.md#list-item)
- [`mui.component.chip`](../../../3rd_party/mui/chip.component.md#chip)

## Screenshots

### Desktop (1440×900)

![Accounts list - desktop](./accounts-list.screenshot-desktop.png)

### Tablet (834×1112)

![Accounts list - tablet](./accounts-list.screenshot-tablet.png)

### Mobile (390×844)

![Accounts list - mobile](./accounts-list.screenshot-mobile.png)

## Interactions

- Create account: click "Add new" in the list header or "Add new bank account" in the empty state → [`app.flow.accounts.create`](../../flows/accounts/accounts-create.flow.md#create-account)
- Navigate to settings: click an account row → [`app.screen.accounts.settings`](./accounts-settings.screen.md#accounts-settings)

## Implementation

- Source: `budget-frontend/src/application/features/bank_accounts_management/pages/list/`
