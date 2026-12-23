# Delete Expense Taxonomy Node

- ID: `flow.expenseTaxonomy.deleteNode`
- Purpose: User deletes an expense taxonomy group or category with confirmation.
- Entry Point: [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)

## Preconditions

- User has selected a node in the hierarchy.

## Main Flow

1. User clicks Delete (Button, outlined, error) on the selected node.
2. Application opens AlertDialog: title "Delete <node>", body text, Cancel / Delete buttons.
3. User clicks Delete → node removed from hierarchy; details panel resets to empty state.

## Alternative Paths

### Cancellation

User clicks Cancel → dialog closes, node unchanged.

### Confirmation Required

Destructive action always requires explicit confirmation via dialog.

## Related Components

- [`mui.dialog`](../../components/mui/dialog.component.md#dialog)
- [`mui.button`](../../components/mui/button.component.md#button)
