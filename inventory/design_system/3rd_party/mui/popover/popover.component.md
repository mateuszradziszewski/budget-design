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
| default | The only variant of this component. |


## States

| State | Reached When | Description |
|---|---|---|
| default | The component is displayed. | The standard presentation. |


## Penpot Reference

- Page ID: `f015dc63-59b0-449a-aa1f-b9df66e3afe1`

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| default | default | [082977ea-d36f-469c-a231-7861bc7b2268](penpot-exports/082977ea-d36f-469c-a231-7861bc7b2268.penpot.png) | [082977ea-d36f-469c-a231-7861bc7b2268](penpot-exports/082977ea-d36f-469c-a231-7861bc7b2268.penpot.png) | [082977ea-d36f-469c-a231-7861bc7b2268](penpot-exports/082977ea-d36f-469c-a231-7861bc7b2268.penpot.png) |

## Behavior

- Opens from the filter selector's "Add filter" chip and closes after a filter is completed.
- Dismissing the popover by clicking outside it or pressing Escape closes the builder and discards any incomplete filter.
- The search inputs in the Property, Operator, and enum Value stages receive focus when their stage opens.
- Used only by [`app.component.filter-selector`](../../../custom/filter-selector.component.md#filter-selector).
