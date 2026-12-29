# List Pagination

- ID: `app.component.list-pagination`
- Source: Custom
- Purpose: Footer for the accounts and wallets lists that changes the number of rows per page and navigates between result pages.
- Composed components: [`mui.component.select`](../../3rd_party/mui/select.component.md#select), [`mui.component.pagination`](../../3rd_party/mui/pagination.component.md#pagination)

## Penpot Reference

Penpot reference file: [penpot.budget.list-pagination](../../../penpot/budget/components/list-pagination.penpot.md#list-pagination)

## Structure

| Element | Description |
|---|---|
| Items per page selector | Right-aligned select labelled "Items per page" with options 3, 10, 25, and 50. Defaults to 10 on the accounts and wallets lists. |
| Page controls | Standard numbered pagination controls placed beside the page-size selector; rendered only when there is more than one page. |

## Behavior

- Changing "Items per page" immediately applies the new page size and returns the list to its first page.
- Selecting another page loads that page's rows and updates the highlighted page number.
- Total pages are calculated from the current matching item count and page size.
- Applying, removing, or clearing filters returns the list to its first page.
- On a list with zero or one page, the footer shows only the "Items per page" selector and no page controls.
- While a page loads, the list area shows loading skeletons matching the current page size; the footer remains part of the populated-list layout, including when filters produce no matches.
- The footer is not shown during the initial list load or when the whole list is empty; in both cases the list area is replaced by its dedicated loading or empty state.
