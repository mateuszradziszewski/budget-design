# Accounts Record

- ID: `app.screen.accounts.record`
- Purpose: Create a new bank account — account number (IBAN), name, description, currency, and opened-at date.
- Layout: [`app.layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default, Validation Error, Submitting

## Components

- [`mui.component.typography`](../../../3rd_party/mui/typography.component.md#typography)
- [`mui.component.textField`](../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.component.select`](../../../3rd_party/mui/select.component.md#select)
- [`mui.component.button`](../../../3rd_party/mui/button.component.md#button)

## Screenshots

### Desktop (1440×900)

![Accounts record - desktop](./accounts-record.screenshot-desktop.png)

### Tablet (834×1112)

![Accounts record - tablet](./accounts-record.screenshot-tablet.png)

### Mobile (390×844)

![Accounts record - mobile](./accounts-record.screenshot-mobile.png)

## Interactions

- Submit form: [`app.flow.accounts.create`](../../flows/accounts/accounts-create.flow.md#create-account)

## Implementation

- Source: `budget-frontend/src/application/features/bank_accounts_management/pages/record/bank_account_record_page.tsx`
