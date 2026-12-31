# Edit Expense Taxonomy Node

- ID: `app.flow.expense-taxonomy.edit-node`
- Purpose: User edits an existing expense taxonomy group or category in the Details panel.
- Entry Point: [`app.screen.expense-taxonomy.list`](../../screens/expense-taxonomy/expenseTaxonomy-list.screen.md#expense-taxonomy-list)

## Preconditions

- User has selected a group or category node in the hierarchy.

## Main Flow

1. Selecting a node shows its editor inline in the Details panel (no dialog).
2. For a group, the editor shows Name and Description fields with a Save button.
3. For a category, the editor shows Name, Description, a disabled Group field, an "Essential Cost of Living" checkbox, and a Save button. It also shows an Applicability section with the timeline view and "Edit Timeline" button.
4. User edits fields and clicks Save.
5. On success, a snackbar shows "Group updated" or "Category updated"; the form resets and the hierarchy and details update.

## Form Input Values

### Group Edit

- **Name**: "New Name"
- **Description**: "Updated description"

### Category Edit

- **Name**: "Renamed Category"
- **Description**: "Updated description"
- **Essential Cost of Living**: toggled from unchecked to checked

## Alternative Paths

### Timeline Editing (Category)

Editing a category's applicability timeline is documented in [`app.flow.expense-taxonomy.edit-applicability-timeline`](./expense-taxonomy-edit-applicability-timeline.flow.md#edit-expense-category-applicability-timeline).

### Validation Error

Group/category Name is required (maximum 255 characters) and Description has a maximum of 1024 characters. The Save button is disabled when the form is not dirty or has validation errors.

### Unsaved Changes

Selecting another node while the current editor has unsaved changes opens an "Unsaved Changes" confirmation dialog with "Discard" and "Cancel" actions.

### Operation Failure

A snackbar shows "Could not update group" or "Could not update category".

### Delete Action

Deleting the selected node is documented in [`app.flow.expense-taxonomy.delete-node`](./expense-taxonomy-delete-node.flow.md#delete-expense-taxonomy-node).

## Related Components

- [`mui.component.text-field`](../../../design_system/3rd_party/mui/text-field/text-field.component.md#text-field)
- [`mui.component.button`](../../../design_system/3rd_party/mui/button/button.component.md#button)
- [`mui.component.dialog`](../../../design_system/3rd_party/mui/dialog/dialog.component.md#dialog)
