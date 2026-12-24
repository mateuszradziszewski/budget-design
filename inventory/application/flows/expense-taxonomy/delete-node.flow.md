# Delete Expense Taxonomy Node

- ID: `flow.expenseTaxonomy.deleteNode`
- Purpose: User deletes an expense taxonomy group or category from its Details panel.
- Entry Point: [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)

## Preconditions

- User has selected a node in the hierarchy.

## Main Flow

1. For a selected category, the Danger Zone shows a "Delete Category" button. For a selected group without categories, it shows a "Delete Group" button.
2. User clicks the delete button; the application sends the `REMOVE_EXPENSE_CATEGORY` or `REMOVE_EXPENSE_CATEGORY_GROUP` command directly.
3. The node is removed from the hierarchy optimistically.

## Alternative Paths

### Group Contains Categories

A group that still contains categories does not show a delete button. Instead the Danger Zone displays a warning: "This group cannot be deleted because it still contains expense categories. Move or delete all categories first."

### Confirmation

No confirmation dialog is shown for the delete action in the current implementation.

### Failure

No dedicated user-visible failure message was verified in the source for the delete action.

## Related Components

- [`mui.button`](../../../3rd_party/mui/button.component.md#button)
