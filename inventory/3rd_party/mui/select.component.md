# Select

- ID: `mui.component.select`
- Source: MUI
- Purpose: Dropdown selection control.

## Penpot Reference

Penpot reference file: [penpot.mui.select](../../../penpot/budget-material-ui-components/select.penpot.md#select)

## Structure

| Element | Description |
|---|---|
| Label | Field label identifying the selection |
| Options | List of selectable values |
| Helper text | Supplementary guidance shown below the field |

## Behavior

- Provides currency selection on the account and wallet record and settings screens, displayed as a standard-style field.
- Currency changes on settings screens are documented in [`app.flow.accounts.change-currency`](../../application/flows/accounts/accounts-change-currency.flow.md#change-bank-account-currency) and [`app.flow.wallets.change-currency`](../../application/flows/wallets/wallets-change-currency.flow.md#change-wallet-currency).
- Wallet currency options already associated with another wallet are disabled and labelled "(already taken)".
- The "Items per page" select in the list footer is described in [`app.component.list-pagination`](../../application/components/list-pagination.component.md#list-pagination).
