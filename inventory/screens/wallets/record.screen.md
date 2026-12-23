# Wallets Record

- ID: `wallets.record`
- Purpose: Create a new wallet record — name, currency, usage timeline.
- Layout: [`layout.main`](../layouts/main.layout.md#layout-main)
- States: Default, Validation Error, Saving, Success

## Components

- [`app.sidebar`](../../components/application/sidebar.component.md#app-sidebar)
- [`mui.paper`](../../components/mui/paper.component.md#paper)
- [`mui.textField`](../../components/mui/text-field.component.md#text-field)
- [`mui.button`](../../components/mui/button.component.md#button)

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

- Source: `budget-frontend/src/features/wallets/`
