# List Item

- ID: `mui.listItem`
- Type: MUI
- Purpose: Row items for lists and selectable option lists.
- Implementation: `@mui/material/ListItem` (with `ListItemButton`, `ListItemAvatar`, `ListItemText`)
- Design System Reference: MUI standard `ListItem` (no application-specific theme override observed)

## Application Usage

Used in:

- Account list rows (`BankAccountListItemBox`) and wallet list rows (`WalletListItemBox`), paired with `ListItemButton`, `ListItemAvatar`, and `ListItemText`
- Filter selector option lists (e.g., parameter, operator, and enum value selectors) using `List`, `ListItem`, and `ListItemButton`

The expense taxonomy hierarchy uses box-based sortable rows rather than `ListItem`. Sidebar navigation is rendered by Toolpad `DashboardLayout`.
