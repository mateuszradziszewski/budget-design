# Wallets Settings

- ID: `wallets.settings`
- Purpose: Edit settings of a single wallet — rename, change currency, change usage timeline, remove wallet.
- States: Default, Dirty Form, Saving, Error

## Components

- [`app.sidebar`](../../components/application/sidebar.md#app-sidebar)
- [`mui.paper`](../../components/mui/paper.md#paper)
- [`mui.dialog`](../../components/mui/dialog.md#dialog)
- [`mui.button`](../../components/mui/button.md#button)

## Interactions

- Remove wallet: destructive action requiring confirmation dialog.

## Implementation

- Source: `budget-frontend/src/features/wallets/`
