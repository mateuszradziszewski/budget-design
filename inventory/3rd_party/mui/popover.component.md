# Popover

- ID: `mui.component.popover`
- Source: MUI
- Purpose: Anchored overlay that hosts the multi-stage filter builder.

## Structure

| Element | Description |
|---|---|
| Anchored panel | Overlay opened directly below the filter bar, with the same width as the filter bar. |
| Builder content | Current filter step: property selection, operator selection, or value input. |

## Variants

| Variant | Description |
|---|---|
| Filter Builder Popover | Anchored overlay opened directly below the filter bar with the same width. |

## States

| State | Reached When | Description |
|---|---|---|
| Closed | The popover is not open. | Builder content is not shown. |
| Property Stage | The builder opens at property selection. | Shows the property search field and property list. |
| Operator Stage | A property is selected. | Shows the operator search field and operator list. |
| Value Stage | An operator is selected. | Shows the property-specific value input. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Filter Builder Popover | Closed | — | — | — |
| Filter Builder Popover | Property Stage | — | — | — |
| Filter Builder Popover | Operator Stage | — | — | — |
| Filter Builder Popover | Value Stage | — | — | — |

## Behavior

- Opens from the filter selector's "Add filter" chip and closes after a filter is completed.
- Dismissing the popover by clicking outside it or pressing Escape closes the builder and discards any incomplete filter.
- The search inputs in the Property, Operator, and enum Value stages receive focus when their stage opens.
- Used only by [`app.component.filter-selector`](../../application/components/filter-selector.component.md#filter-selector).
