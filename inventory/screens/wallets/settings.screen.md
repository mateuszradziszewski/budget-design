# Wallets Settings

- ID: `wallets.settings`
- Purpose: Edit settings of a single wallet — rename, change currency, change usage timeline, remove wallet.
- Layout: [`layout.main`](../layouts/main.layout.md#layout-main)
- States: Default, Dirty Form, Saving, Error

## Components

- [`app.sidebar`](../../components/application/sidebar.component.md#app-sidebar)
- [`mui.paper`](../../components/mui/paper.component.md#paper)
- [`mui.dialog`](../../components/mui/dialog.component.md#dialog)
- [`mui.button`](../../components/mui/button.component.md#button)

## Screenshots

*Pending test data — requires at least one wallet in the database.*

## Interactions

- Remove wallet: destructive action requiring confirmation dialog.

## Implementation

- Source: `budget-frontend/src/features/wallets/`
