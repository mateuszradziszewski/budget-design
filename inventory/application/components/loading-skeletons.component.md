# Loading Skeletons

- ID: `app.component.loading-skeletons`
- Source: Custom
- Purpose: Placeholder rows shown while a list or list page is loading.

## Structure

| Element | Description |
|---|---|
| Skeleton row | Full-width rounded rectangular placeholder sized to occupy a list row. |
| Skeleton group | Vertically repeated skeleton rows with spacing between them. |

## Variants

| Variant | Description |
|---|---|
| Default | Vertically stacked rounded skeleton rows. |

## States

| State | Reached When | Description |
|---|---|---|
| Initial Load | Before the initial list response arrives. | Five skeleton rows replace the complete list area, including the list action, filter selector, and pagination footer. |
| Page Loading | A page of an already displayed list is loading. | Skeleton rows matching the current page size appear inside the list area; the list action, filter bar, and pagination footer remain. |
| Loaded | Loading has finished. | Skeleton rows are replaced by list rows, the no-results state, or the empty state. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Initial Load | — | — | — |
| Default | Page Loading | — | — | — |
| Default | Loaded | — | — | — |

## Components

- [`mui.component.skeleton`](../../design_system/3rd_party/mui/skeleton.component.md#skeleton)

## Behavior

- Before the initial list response arrives, five skeleton rows replace the complete list area, including the list action, filter selector, and pagination footer.
- While a page of an already displayed list is loading, skeleton rows are shown inside the list area with a count equal to the current page size (10 by default, or the selected value of 3, 25, or 50). The list action, filter bar, and pagination footer remain rendered around them.
- Skeleton rows are replaced by the loaded list rows, the no-results state, or the empty state as soon as loading finishes.
