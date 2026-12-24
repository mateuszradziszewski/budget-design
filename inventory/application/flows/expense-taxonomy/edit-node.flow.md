# Edit Expense Taxonomy Node

- ID: `flow.expenseTaxonomy.editNode`
- Purpose: User edits an existing expense taxonomy group or category in the Details panel.
- Entry Point: [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)

## Preconditions

- User has selected a group or category node in the hierarchy.

## Main Flow

1. Selecting a node shows its editor inline in the Details panel (no dialog).
2. For a group, the editor shows Name and Description fields with a Save button.
3. For a category, the editor shows Name, Description, a disabled Group field, an "Essential Cost of Living" checkbox, and a Save button. It also shows an Applicability section with the timeline view and "Edit Timeline" button.
4. User edits fields and clicks Save; the application sends `CHANGE_EXPENSE_CATEGORY_GROUP` for groups or `CHANGE_EXPENSE_CATEGORY` for categories.
5. On success, a snackbar shows "Group updated" or "Category updated"; the form resets and the hierarchy/details update optimistically.

## Alternative Paths

### Timeline Editing (Category)

Clicking "Edit Timeline" shows the timeline editor with "Save Timeline" and "Cancel" buttons. Save Timeline sends `CHANGE_EXPENSE_CATEGORY_APPLICABILITY_TIMELINE` and returns to the timeline view. Cancel restores the previous timeline and exits editing.

### Validation Error

Group/category Name is required (maximum 255 characters) and Description has a maximum of 1024 characters. The Save button is disabled when the form is not dirty or has validation errors.

### Unsaved Changes

Selecting another node while the current editor has unsaved changes opens an "Unsaved Changes" confirmation dialog with "Discard" and "Cancel" actions.

### Operation Failure

A snackbar shows "Could not update group" or "Could not update category".

### Delete Action

Deleting the selected node is documented in [`flow.expenseTaxonomy.deleteNode`](./delete-node.flow.md#delete-expense-taxonomy-node).

## Related Components

- [`mui.textField`](../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.button`](../../../3rd_party/mui/button.component.md#button)
- [`mui.dialog`](../../../3rd_party/mui/dialog.component.md#dialog)
