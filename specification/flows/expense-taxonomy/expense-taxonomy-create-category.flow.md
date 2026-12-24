# Create Expense Category

- ID: `app.flow.expenseTaxonomy.createCategory`
- Inventory: [`app.flow.expenseTaxonomy.createCategory`](../../../inventory/flows/expense-taxonomy/expense-taxonomy-create-category.flow.md#create-expense-category)

## Preconditions

Document approved preconditions.

## Main Flow

1. User selects a group in the hierarchy.
2. User clicks "Create category" button.
3. Application opens the CreateCategoryDialog.
4. User fills Name, Description, Compulsory cost of living, Applicability timeline.
5. User clicks Save; application validates and creates the category.

## Alternative Paths

### No Group Selected

"Create category" button is disabled.

### Validation Error

Invalid timeline → error text, Save disabled.

### Cancellation

User clicks Cancel → dialog closes, no change.

## Visual References

- [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)
