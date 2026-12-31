# Paginate Accounts List

- ID: `app.flow.accounts.paginate-list`
- Purpose: User changes the number of bank accounts per page and navigates between pages of results.
- Entry Point: [`app.screen.accounts.list`](../../screens/accounts/accounts-list.screen.md#accounts-list)

## Preconditions

- At least one bank account exists and the accounts list shows the list action, filter selector, rows, and pagination footer.
- Page navigation controls are visible only when the current result set has more than one page.

## Main Flow

1. The right-aligned pagination footer shows the "Items per page" selector with the default value "10".
2. With 12 accounts, the first page shows `Account 01` through `Account 10`, and the page controls show two pages.
3. User clicks page 2; the list shows `Account 11` and `Account 12`.
4. User changes "Items per page" to "3"; the list returns to page 1, shows `Account 01` through `Account 03`, and the page controls show four pages.
5. User clicks page 4; the list shows `Account 10` through `Account 12`.
6. User changes "Items per page" to "25"; the list returns to page 1, shows all 12 accounts, and the page controls disappear while "Items per page" remains.

## Form Input Values

- **Items per page changed to**: "3", then "25"

## Alternative Paths

### Single Page

When the matching result count fits on one page, the footer shows only the "Items per page" selector and no page controls.

### Filter Change Resets Page

Applying, removing, or clearing filters returns the list to its first page before showing the new results. For example, starting on page 2 of all accounts and then applying `Currency: equals "Euro"` shows page 1 of the matching accounts. Filter behavior is documented in [`app.flow.accounts.filter-list`](./accounts-filter-list.flow.md#filter-accounts-list).

### Filtered No Results

When filters match no accounts, the footer remains rendered with the "Items per page" selector and no page controls; the list area shows the no-results state.

### Page Loading

While a page's rows are loading, the list area shows loading skeletons in a count equal to the current page size. The footer remains visible during that load.

## Related Components

- [`app.component.list-pagination`](../../../design_system/custom/list-pagination.component.md#list-pagination)
- [`app.component.loading-skeletons`](../../../design_system/custom/loading-skeletons.component.md#loading-skeletons)
- [`app.component.list-empty-state`](../../../design_system/custom/list-empty-state.component.md#list-empty-state)
- [`app.component.filter-selector`](../../../design_system/custom/filter-selector.component.md#filter-selector)
