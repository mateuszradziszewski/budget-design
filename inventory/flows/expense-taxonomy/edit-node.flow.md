# Edit Expense Taxonomy Node

- ID: `flow.expenseTaxonomy.editNode`
- Purpose: User edits an existing expense taxonomy group or category.
- Entry Point: [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)

## Preconditions

- User has selected a node in the hierarchy.

## Main Flow

1. User selects a node; details panel shows editable fields.
2. User clicks Edit → editor dialog opens pre-filled with current values.
3. User edits fields and clicks Save → node updated in hierarchy and details panel.

## Alternative Paths

### Cancellation

User clicks Cancel → changes discarded, dialog closes.

### Delete Action

Opens confirmation dialog; destructive color (`color.error.main`).

### Compulsory Toggle

Toggling the "Compulsory cost of living" checkbox shows checked/unchecked visual.

## Related Components

- [`mui.dialog`](../../components/mui/dialog.component.md#dialog)
- [`mui.textField`](../../components/mui/text-field.component.md#text-field)
- [`mui.checkbox`](../../components/mui/checkbox.component.md#checkbox)
- [`mui.button`](../../components/mui/button.component.md#button)
