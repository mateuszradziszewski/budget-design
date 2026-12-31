# Create Expense Category

- ID: `app.flow.expense-taxonomy.create-category`
- Purpose: User creates a new expense category within a group from the taxonomy hierarchy.
- Entry Point: [`app.screen.expense-taxonomy.list`](../../screens/expense-taxonomy/expenseTaxonomy-list.screen.md#expense-taxonomy-list)

## Preconditions

- The hierarchy contains at least one expense category group.

## Main Flow

1. User clicks the "Add Category" button associated with a group in the Hierarchy panel.
2. The Details panel displays the "New Category" form with Name, Description, a disabled Group field showing the parent group, an "Essential Cost of Living" checkbox, an Applicability Timeline editor, and Create/Cancel buttons.
3. User fills in the fields and configures the applicability timeline.
4. User clicks Create; the form validates and submits for the parent group.
5. On success, a snackbar shows "Category created" and the new category appears under the group in the hierarchy.

## Form Input Values

- **Name**: Groceries
- **Description**: Supermarket and food stores
- **Essential Cost of Living**: unchecked (or checked for the essential variant)
- **Applicability timeline**: one interval, no start date, no end date (unlimited)

## Alternative Paths

### Validation Error

Name is required (maximum 255 characters), Description has a maximum of 1024 characters, and the timeline requires at least one interval. Validation errors are shown in the form and no change is submitted while invalid.

### Cancellation

Clicking Cancel clears the selection. If the form has unsaved changes, an "Unsaved Changes" confirmation dialog appears first with "Discard" and "Cancel" actions; choosing Discard clears the selection, while Cancel keeps the form open.

### Operation Failure

A snackbar shows "Could not create category".

## Related Components

- [`mui.component.text-field`](../../../design_system/3rd_party/mui/text-field/text-field.component.md#text-field)
- [`mui.component.button`](../../../design_system/3rd_party/mui/button/button.component.md#button)
- [`mui.component.dialog`](../../../design_system/3rd_party/mui/dialog/dialog.component.md#dialog)
