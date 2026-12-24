# Accounts Record

- ID: `accounts.record`
- Purpose: Create a new bank account — account number (IBAN), name, description, currency, and opened-at date.
- Layout: [`layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default, Validation Error, Submitting

## Components

- [`mui.typography`](../../../3rd_party/mui/typography.component.md#typography)
- [`mui.textField`](../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.select`](../../../3rd_party/mui/select.component.md#select)
- [`mui.button`](../../../3rd_party/mui/button.component.md#button)

## Screenshots

### Desktop (1440×900)

![Accounts record - desktop](./record-desktop.png)

### Tablet (834×1112)

![Accounts record - tablet](./record-tablet.png)

### Mobile (390×844)

![Accounts record - mobile](./record-mobile.png)

## Interactions

- Submit form: [`flow.accounts.create`](../../flows/accounts/create.flow.md#create-account)

## Implementation

- Source: `budget-frontend/src/application/features/bank_accounts_management/pages/record/bank_account_record_page.tsx`
