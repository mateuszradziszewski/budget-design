# Chip

- ID: `mui.component.chip`
- Source: MUI
- Purpose: Compact label for status indicators and metadata.

## Structure

| Type | Description |
|---|---|
| Status chip | Small label showing open/closed for accounts ("Open" success, "Closed" default) and in use/not in use for wallets ("In use" success, "Not in use" default) |
| Filter chip | Compact label representing an active list filter, shown in an outlined or default style |

## Variants

| Variant | Description |
|---|---|
| Status Chip | Small label showing account open/closed status ("Open" success, "Closed" default) or wallet in use/not in use status ("In use" success, "Not in use" default). |
| Filter Chip | Compact label representing an active list filter, shown in an outlined or default style. |

## States

| State | Reached When | Description |
|---|---|---|
| Default | A status or filter chip is displayed. | Displays the status label or filter text. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Status Chip | Default | — | — | — |
| Filter Chip | Default | — | — | — |

## Behavior

- Status chips appear in account and wallet list rows and in the corresponding settings headers.
- Filter chips represent filters currently applied to a list or the filter currently being built; filter chip behavior is documented in [`app.component.filter-selector`](../../application/components/filter-selector.component.md#filter-selector).
