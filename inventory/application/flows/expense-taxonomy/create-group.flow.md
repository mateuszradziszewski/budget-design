# Create Expense Category Group

- ID: `flow.expenseTaxonomy.createGroup`
- Purpose: User creates a new expense category group from the taxonomy hierarchy.
- Entry Point: [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)

## Preconditions

- User is on the Expense Taxonomy screen.

## Main Flow

1. User clicks the "Add Group" button in the Hierarchy panel header.
2. The Details panel displays the "New Group" form with Name and Description fields and Create/Cancel buttons.
3. User fills in Name and Description.
4. User clicks Create; the form validates and sends the `CREATE_EXPENSE_CATEGORY_GROUP` command.
5. On success, a snackbar shows "Group created" and the new group appears in the hierarchy.

## Alternative Paths

### Validation Error

Name is required (maximum 255 characters) and Description has a maximum of 1024 characters. Validation errors are shown in the form and no command is sent while invalid.

### Cancellation

Clicking Cancel clears the selection. If the form has unsaved changes, an "Unsaved Changes" confirmation dialog appears first with "Discard" and "Cancel" actions; choosing Discard clears the selection, while Cancel keeps the form open.

### Operation Failure

A snackbar shows "Could not create group".

## Related Components

- [`mui.textField`](../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.button`](../../../3rd_party/mui/button.component.md#button)
- [`mui.dialog`](../../../3rd_party/mui/dialog.component.md#dialog)
