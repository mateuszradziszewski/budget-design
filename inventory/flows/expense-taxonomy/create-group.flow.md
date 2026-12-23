# Create Expense Category Group

- ID: `flow.expenseTaxonomy.createGroup`
- Purpose: User creates a new expense category group via a dialog.
- Entry Point: [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)

## Preconditions

- User is on the Expense Taxonomy screen.

## Main Flow

1. User clicks "Create group" (Button, contained, primary).
2. Application opens the CreateGroupDialog (focus trapped, title "New Group").
3. User fills Name (required) and Description.
4. User clicks Save → group appears in hierarchy; details panel shows new group.

## Alternative Paths

### Validation Error

Empty name → Save disabled, error text under the Name field.

### Cancellation

User clicks Cancel → dialog closes, no change.

### Saving

Save disabled + spinner while persisting.

### Success

Toast notification; hierarchy updated.

## Related Components

- [`mui.dialog`](../../components/mui/dialog.component.md#dialog)
- [`mui.textField`](../../components/mui/text-field.component.md#text-field)
- [`mui.button`](../../components/mui/button.component.md#button)
