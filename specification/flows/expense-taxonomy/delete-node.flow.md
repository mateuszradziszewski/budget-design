# Delete Expense Taxonomy Node

- ID: `flow.expenseTaxonomy.deleteNode`
- Inventory: [`flow.expenseTaxonomy.deleteNode`](../../../inventory/flows/expense-taxonomy/delete-node.flow.md#delete-expense-taxonomy-node)

## Preconditions

Document approved preconditions.

## Main Flow

1. User clicks Delete on the selected node.
2. Application opens AlertDialog with title "Delete <node>", body text, Cancel / Delete buttons.
3. User clicks Delete → node removed from hierarchy; details panel resets to empty state.

## Alternative Paths

### Cancellation

User clicks Cancel → dialog closes, node unchanged.

### Confirmation Required

Destructive action always requires explicit confirmation.

## Visual References

- [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)
