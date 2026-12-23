# Create Expense Category Group

- ID: `flow.expenseTaxonomy.createGroup`
- Inventory: [`flow.expenseTaxonomy.createGroup`](../../../inventory/flows/expense-taxonomy/create-group.flow.md#create-expense-category-group)

## Preconditions

Document approved preconditions.

## Main Flow

1. User clicks "Create group" button on the Expense Taxonomy screen.
2. Application opens the CreateGroupDialog with focus trapped.
3. User fills Name (required) and Description.
4. User clicks Save; application validates and creates the group.
5. Group appears in hierarchy; details panel shows new group.

## Alternative Paths

### Validation Error

Empty name → Save disabled, error text under the Name field.

### Cancellation

User clicks Cancel → dialog closes, no change.

### Operation Failure

Document approved user-visible failure feedback.

## Visual References

- [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)
