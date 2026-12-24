# Chip

- ID: `mui.chip`
- Type: MUI
- Purpose: Compact label for status indicators and metadata.
- Implementation: `@mui/material/Chip`
- Design System Reference: MUI standard `Chip` (no application-specific theme override observed)

## Application Usage

| Variant | Prop combination | Usage |
|---|---|---|
| Status chip | default `size="small"` | `BankAccountStatusChip` ("Open" success / "Closed" default) in account list rows and account settings header; `WalletStatusChip` ("In use" success / "Not in use" default) in wallet list rows and wallet settings header |
| Filter chip | `variant="outlined"` / default | Active list filters (`FilterChip`, `ParameterFilterChip`, `ParameterFilterSelectorBox`) |

The expense taxonomy "Essential Cost of Living" indicator is rendered as a star icon, not a Chip.
