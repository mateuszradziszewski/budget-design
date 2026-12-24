# Edit Expense Taxonomy Node

- ID: `app.flow.expenseTaxonomy.editNode`
- Inventory: [`app.flow.expenseTaxonomy.editNode`](../../../inventory/flows/expense-taxonomy/expense-taxonomy-edit-node.flow.md#edit-expense-taxonomy-node)

## Preconditions

Document approved preconditions.

## Main Flow

1. User selects a node; details panel shows editable fields.
2. User clicks Edit → editor dialog opens pre-filled with current values.
3. User edits fields and clicks Save → node updated in hierarchy and details panel.

## Alternative Paths

### Cancellation

User clicks Cancel → changes discarded, dialog closes.

### Delete Action

Opens confirmation dialog with destructive color.

## Visual References

- [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)
