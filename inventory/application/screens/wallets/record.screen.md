# Wallets Record

- ID: `wallets.record`
- Purpose: Create a new wallet record — name, currency, and usage timeline.
- Layout: [`layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default, Validation Error, Submitting

## Components

- [`mui.typography`](../../../3rd_party/mui/typography.component.md#typography)
- [`mui.paper`](../../../3rd_party/mui/paper.component.md#paper)
- [`mui.textField`](../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.select`](../../../3rd_party/mui/select.component.md#select)
- [`mui.button`](../../../3rd_party/mui/button.component.md#button)

## Screenshots

### Desktop (1440×900)

![Wallets record - desktop](./record-desktop.png)

### Tablet (834×1112)

![Wallets record - tablet](./record-tablet.png)

### Mobile (390×844)

![Wallets record - mobile](./record-mobile.png)

## Interactions

- Submit form: [`flow.wallets.create`](../../flows/wallets/create.flow.md#create-wallet)

## Implementation

- Source: `budget-frontend/src/application/features/wallet_management/pages/record/wallet_record_page.tsx`
