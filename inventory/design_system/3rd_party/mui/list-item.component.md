# List Item

- ID: `mui.component.list-item`
- Source: MUI
- Purpose: Row items for lists and selectable option lists.

## Structure

| Element | Description |
|---|---|
| List row | Row containing an avatar or icon, primary text, and a clickable region |
| Option row | Selectable row used in filter option lists |

## Variants

| Variant | Description |
|---|---|
| List Row | Row containing an avatar or icon, primary text, and a clickable region. |
| Option Row | Selectable row used in filter option lists. |

## States

| State | Reached When | Description |
|---|---|---|
| Default | The row is displayed. | Renders the row content. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| List Row | Default | — | — | — |
| Option Row | Default | — | — | — |

## Behavior

- Account and wallet list rows are clickable and open the corresponding settings screen.
- Filter selector option lists use rows to present selectable options; see [`app.component.filter-selector`](../../application/components/filter-selector.component.md#filter-selector).
- Sidebar navigation is provided by the dashboard layout rather than these list rows.
