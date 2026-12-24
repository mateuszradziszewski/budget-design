# Wallets Record

- ID: `app.screen.wallets.record`
- Purpose: Create a new wallet record — name, currency, and usage timeline.
- Layout: [`app.layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default, Validation Error, Submitting

## Components

- [`mui.component.typography`](../../../3rd_party/mui/typography.component.md#typography)
- [`mui.component.paper`](../../../3rd_party/mui/paper.component.md#paper)
- [`mui.component.textField`](../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.component.select`](../../../3rd_party/mui/select.component.md#select)
- [`mui.component.button`](../../../3rd_party/mui/button.component.md#button)

## Screenshots

### Desktop (1440×900)

![Wallets record - desktop](./wallets-record.screenshot-desktop.png)

### Tablet (834×1112)

![Wallets record - tablet](./wallets-record.screenshot-tablet.png)

### Mobile (390×844)

![Wallets record - mobile](./wallets-record.screenshot-mobile.png)

## Interactions

- Submit form: [`app.flow.wallets.create`](../../flows/wallets/wallets-create.flow.md#create-wallet)

## Implementation

- Source: `budget-frontend/src/application/features/wallet_management/pages/record/wallet_record_page.tsx`
