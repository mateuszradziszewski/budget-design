# List Pagination

- ID: `app.component.list-pagination`
- Source: Custom
- Purpose: Footer for the accounts and wallets lists that changes the number of rows per page and navigates between result pages.

## Structure

| Element | Description |
|---|---|
| Items per page selector | Right-aligned select labelled "Items per page" with options 3, 10, 25, and 50. Defaults to 10 on the accounts and wallets lists. |
| Page controls | Standard numbered pagination controls placed beside the page-size selector; rendered only when there is more than one page. |

## Variants

| Variant | Description |
|---|---|
| Default | Right-aligned footer with an "Items per page" selector and optional page controls. |

## States

| State | Reached When | Description |
|---|---|---|
| Single Page | The list has zero or one page of results. | Shows only the "Items per page" selector. |
| Multiple Pages | The list has more than one page of results. | Shows the "Items per page" selector and numbered page controls. |
| Hidden | Initial load or the whole list is empty. | The footer is not shown. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Single Page | — | — | — |
| Default | Multiple Pages | — | — | — |
| Default | Hidden | — | — | — |

## Components

- [`mui.component.select`](../../design_system/3rd_party/mui/select.component.md#select)
- [`mui.component.pagination`](../../design_system/3rd_party/mui/pagination.component.md#pagination)

## Behavior

- Changing "Items per page" immediately applies the new page size and returns the list to its first page.
- Selecting another page loads that page's rows and updates the highlighted page number.
- Total pages are calculated from the current matching item count and page size.
- Applying, removing, or clearing filters returns the list to its first page.
- On a list with zero or one page, the footer shows only the "Items per page" selector and no page controls.
- While a page loads, the list area shows loading skeletons matching the current page size; the footer remains part of the populated-list layout, including when filters produce no matches.
- The footer is not shown during the initial list load or when the whole list is empty; in both cases the list area is replaced by its dedicated loading or empty state.
