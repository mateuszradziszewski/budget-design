# Popover

- ID: `mui.component.popover`
- Source: MUI
- Purpose: Anchored overlay that hosts the multi-stage filter builder.

## Penpot Reference

Penpot reference file: [penpot.mui.popover](../../../penpot/budget-material-ui-components/popover.penpot.md#popover)

## Structure

| Element | Description |
|---|---|
| Anchored panel | Overlay opened directly below the filter bar, with the same width as the filter bar. |
| Builder content | Current filter step: property selection, operator selection, or value input. |

## Behavior

- Opens from the filter selector's "Add filter" chip and closes after a filter is completed.
- Dismissing the popover by clicking outside it or pressing Escape closes the builder and discards any incomplete filter.
- The search inputs in the Property, Operator, and enum Value stages receive focus when their stage opens.
- Used only by [`app.component.filter-selector`](../../application/components/filter-selector.component.md#filter-selector).
