# Reorder Expense Taxonomy Node

- ID: `app.flow.expense-taxonomy.reorder-node`
- Purpose: User changes the display order of sibling taxonomy groups or sibling categories by drag-and-drop.
- Entry Point: [`app.screen.expense-taxonomy.list`](../../screens/expense-taxonomy/expenseTaxonomy-list.screen.md#expense-taxonomy-list)

## Preconditions

- At least two groups exist, or at least two categories exist in the same group.
- For reordering categories, the group is expanded so its category rows are visible.

## Main Flow

1. Each hierarchy row shows a drag handle with the accessible label `Drag <name>`.
2. User presses a drag handle and drags the node onto another sibling. Once the drag starts, the dragged row becomes faded.
3. Dropping onto a sibling moves the dragged node to that sibling's position and shifts the intervening siblings accordingly.
4. The hierarchy immediately shows the new order.
5. The new order is persisted and remains after reloading the page.

## Form Input Values

None.

## Alternative Paths

### Drop Without a Valid Target

Dropping on the dragged node itself, or dropping without another sibling as the target, leaves the order unchanged.

### Sibling-Only Reordering

Groups reorder only among root groups, and categories reorder only among categories of the same group. A category cannot be moved to a different group by dragging, and categories and groups cannot be intermixed.

### Collapsed Group

A group's categories are not visible while it is collapsed, so they cannot be dragged until the group is expanded. See [`app.flow.expense-taxonomy.expand-collapse-group`](./expense-taxonomy-expand-collapse-group.flow.md#expand-or-collapse-expense-taxonomy-group).

### Feedback

No confirmation dialog or snackbar is shown for a reorder, and no dedicated success or failure message was observed for this action.

## Related Components

- [`app.component.hierarchy-panel`](../../../design_system/custom/hierarchy-panel.component.md#hierarchy-panel)
