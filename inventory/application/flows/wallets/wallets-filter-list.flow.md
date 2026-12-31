# Filter Wallets List

- ID: `app.flow.wallets.filter-list`
- Purpose: User narrows the wallets list by search text or currency.
- Entry Point: [`app.screen.wallets.list`](../../screens/wallets/wallets-list.screen.md#wallets-list)

## Preconditions

- At least one wallet exists, so the list action, filter selector, rows, and pagination footer are shown.

## Main Flow

1. The filter bar shows the "Add filter" chip.
2. User clicks "Add filter"; the filter builder opens below the bar and an outlined partial chip reads "Select property...".
3. User chooses "Search"; the builder moves to the Operator stage and the partial chip reads `Search: ???`.
4. User chooses "contains"; the builder moves to the Value stage and the partial chip reads `Search: contains ???`.
5. User types "Cash" and presses Enter; the filter chip `Search: contains "Cash"` is appended, the partial chip disappears, the builder closes, the list updates, and a "Clear all" chip appears.
6. User adds `Currency: equals "Euro"` through the same Property → Operator → Value sequence, choosing "Euro" from the value list.
7. Clicking an applied chip's delete icon removes that filter and updates the list; clicking "Clear all" removes every filter and restores the unfiltered list.

## Form Input Values

- **Search filter**: property "Search", operator "contains", value "Cash"
- **Currency filter**: property "Currency", operator "equals", value "Euro"
- **No-match search**: property "Search", operator "contains", value "zzz-no-wallet"

## Alternative Paths

### Other Operators

- For the text property "Search", the available operators are "equals", "not equals", "contains", "starts with", and "ends with".
- For the enum property "Currency", the available operators are "equals" and "not equals".

### Property Restriction

After `Currency: equals "Euro"` is applied, the "Currency" property is unavailable in the builder until that filter is removed. The same rule applies to "Search" if it already has an `equals` filter.

### Dismissing the Builder

Clicking outside the builder or dismissing it closes the builder and clears the incomplete partial chip; already applied filters remain unchanged.

### No Matching Wallets

When the applied filters match no wallets, the list area shows "No items found" with "Get started by adding your first item" and no call-to-action button. The list action, filter bar, and pagination footer remain visible. Removing or changing filters restores matching rows.

### Pagination Reset

Applying, removing, or clearing filters returns the list to its first page. Pagination behavior is documented in [`app.flow.wallets.paginate-list`](./wallets-paginate-list.flow.md#paginate-wallets-list).

## Related Components

- [`app.component.filter-selector`](../../../design_system/custom/filter-selector.component.md#filter-selector)
- [`app.component.list-empty-state`](../../../design_system/custom/list-empty-state.component.md#list-empty-state)
- [`app.component.list-pagination`](../../../design_system/custom/list-pagination.component.md#list-pagination)
- [`mui.component.chip`](../../../design_system/3rd_party/mui/chip/chip.component.md#chip)
- [`mui.component.popover`](../../../design_system/3rd_party/mui/popover/popover.component.md#popover)
