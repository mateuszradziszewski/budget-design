# Create Expense Category

- ID: `flow.expenseTaxonomy.createCategory`
- Purpose: User creates a new expense category within a selected group via a dialog.
- Entry Point: [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)

## Preconditions

- User has selected a group in the hierarchy.

## Main Flow

1. User selects a group in the hierarchy.
2. User clicks "Create category" (Button, contained, primary).
3. Application opens the CreateCategoryDialog.
4. User fills Name, Description, Compulsory cost of living (checkbox), Applicability timeline.
5. User clicks Save → category appears under the group in the hierarchy.

## Alternative Paths

### No Group Selected

"Create category" button is disabled.

### Validation Error

Invalid timeline → error text, Save disabled.

### Cancellation

User clicks Cancel → dialog closes, no change.

## Related Components

- [`mui.dialog`](../../components/mui/dialog.component.md#dialog)
- [`mui.textField`](../../components/mui/text-field.component.md#text-field)
- [`mui.checkbox`](../../components/mui/checkbox.component.md#checkbox)
- [`mui.button`](../../components/mui/button.component.md#button)
