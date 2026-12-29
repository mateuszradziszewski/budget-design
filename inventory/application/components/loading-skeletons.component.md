# Loading Skeletons

- ID: `app.component.loading-skeletons`
- Source: Custom
- Purpose: Placeholder rows shown while a list or list page is loading.
- Composed components: [`mui.component.skeleton`](../../3rd_party/mui/skeleton.component.md#skeleton)

## Penpot Reference

Penpot reference file: [penpot.budget.loading-skeletons](../../../penpot/budget/components/loading-skeletons.penpot.md#loading-skeletons)

## Structure

| Element | Description |
|---|---|
| Skeleton row | Full-width rounded rectangular placeholder sized to occupy a list row. |
| Skeleton group | Vertically repeated skeleton rows with spacing between them. |

## Behavior

- Before the initial list response arrives, five skeleton rows replace the complete list area, including the list action, filter selector, and pagination footer.
- While a page of an already displayed list is loading, skeleton rows are shown inside the list area with a count equal to the current page size (10 by default, or the selected value of 3, 25, or 50). The list action, filter bar, and pagination footer remain rendered around them.
- Skeleton rows are replaced by the loaded list rows, the no-results state, or the empty state as soon as loading finishes.
