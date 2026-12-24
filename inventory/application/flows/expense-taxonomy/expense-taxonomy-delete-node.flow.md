# Delete Expense Taxonomy Node

- ID: `app.flow.expenseTaxonomy.deleteNode`
- Purpose: User deletes an expense taxonomy group or category from its Details panel.
- Entry Point: [`app.screen.expenseTaxonomy.list`](../../screens/expense-taxonomy/expenseTaxonomy-list.screen.md#expense-taxonomy-list)

## Preconditions

- User has selected a node in the hierarchy.

## Main Flow

1. For a selected category, the Danger Zone shows a "Delete Category" button. For a selected group without categories, it shows a "Delete Group" button.
2. User clicks the delete button.
3. The node is removed from the hierarchy optimistically.

## Data Values

No user input is required — the action is a single click.

### Test Data for Deletion Scenarios

- **Delete empty group**: group name "To Delete", no categories
- **Delete category**: group name "Food & Dining", category name "To Delete"
- **Blocked group deletion**: group name "Non-empty" with one category "Some Category" — delete button not shown, warning displayed instead

## Alternative Paths

### Group Contains Categories

A group that still contains categories does not show a delete button. Instead the Danger Zone displays a warning: "This group cannot be deleted because it still contains expense categories. Move or delete all categories first."

### Confirmation

No confirmation dialog is shown for the delete action in the current implementation.

### Failure

No dedicated user-visible failure message was verified for the delete action.

## Related Components

- [`mui.component.button`](../../../3rd_party/mui/button.component.md#button)
