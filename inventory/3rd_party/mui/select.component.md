# Select

- ID: `mui.component.select`
- Source: MUI
- Purpose: Dropdown selection control.

## Structure

| Element | Description |
|---|---|
| Label | Field label identifying the selection |
| Options | List of selectable values |
| Helper text | Supplementary guidance shown below the field |

## Variants

| Variant | Description |
|---|---|
| Currency Select | Standard-style select providing currency selection on account and wallet record and settings screens. |
| Items Per Page Select | Select in the list footer with options 3, 10, 25, and 50 (default 10). |

## States

| State | Reached When | Description |
|---|---|---|
| Default | The select is enabled. | Shows the selected value and allows choosing an option. |
| Disabled | The select is disabled, such as while wallet currencies load or before currency editing is enabled. | Shows the current value without allowing changes. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Currency Select | Default | — | — | — |
| Currency Select | Disabled | — | — | — |
| Items Per Page Select | Default | — | — | — |
| Items Per Page Select | Disabled | — | — | — |

## Behavior

- Provides currency selection on the account and wallet record and settings screens, displayed as a standard-style field.
- Currency changes on settings screens are documented in [`app.flow.accounts.change-currency`](../../application/flows/accounts/accounts-change-currency.flow.md#change-bank-account-currency) and [`app.flow.wallets.change-currency`](../../application/flows/wallets/wallets-change-currency.flow.md#change-wallet-currency).
- Wallet currency options already associated with another wallet are disabled and labelled "(already taken)".
- The "Items per page" select in the list footer is described in [`app.component.list-pagination`](../../application/components/list-pagination.component.md#list-pagination).
