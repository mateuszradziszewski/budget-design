# Delete Expense Taxonomy Node

- ID: `app.flow.expense-taxonomy.delete-node`
- Purpose: User deletes an expense taxonomy group or category from its Details panel.
- Entry Point: [`app.screen.expense-taxonomy.list`](../../screens/expense-taxonomy/expenseTaxonomy-list.screen.md#expense-taxonomy-list)

## Preconditions

- User has selected a node in the hierarchy.

## Main Flow

1. For a selected category, the Danger Zone shows a "Delete Category" button. For a selected group without categories, it shows a "Delete Group" button.
2. User clicks the delete button.
3. The node is removed from the hierarchy optimistically.

## Form Input Values

None.

## Alternative Paths

### Group Contains Categories

A group that still contains categories does not show a delete button. Instead the Danger Zone displays a warning: "This group cannot be deleted because it still contains expense categories. Move or delete all categories first."

### Confirmation

No confirmation dialog is shown for the delete action in the current implementation.

### Failure

No dedicated user-visible failure message was verified for the delete action.

## Related Components

- [`mui.component.button`](../../../design_system/3rd_party/mui/button/button.component.md#button)
