# Select

- ID: `mui.select`
- Type: MUI
- Purpose: Dropdown selection control.
- Implementation: `@mui/material/Select`
- Design System Reference: MUI standard `Select` (no application-specific theme override observed)

## Application Usage

Used through feature/framework input wrappers:

- `CurrencyInput` (framework) for account currency selection on the account record and settings screens
- `WalletCurrencyInput` (wallet management) for wallet currency selection on the wallet record and settings screens; options are fetched from `/api/wallet-currency`, and currencies already associated with another wallet are disabled and labelled "(already taken)"

Both wrappers render `FormControl`, `InputLabel`, `Select`, `MenuItem`, and `FormHelperText`, and use `variant="standard"` from the account/wallet forms.
