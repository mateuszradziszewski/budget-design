# List Item

- ID: `mui.component.listItem`
- Source: MUI
- Purpose: Row items for lists and selectable option lists.

## Penpot Reference

- Frame: Not yet defined
- Status: Not yet defined
## Structure

| Element | Description |
|---|---|
| List row | Row containing an avatar or icon, primary text, and a clickable region |
| Option row | Selectable row used in filter option lists |

## Behavior

- Account and wallet list rows are clickable and open the corresponding settings screen.
- Filter selector option lists use rows to present selectable options.
- Sidebar navigation is provided by the dashboard layout rather than these list rows.

## Implementation

- Source: `@mui/material/ListItem` (with `ListItemButton`, `ListItemAvatar`, `ListItemText`)
