# Expand or Collapse Expense Taxonomy Group

- ID: `app.flow.expense-taxonomy.expand-collapse-group`
- Purpose: User expands a taxonomy group to browse its categories or collapses it to hide them.
- Entry Point: [`app.screen.expense-taxonomy.list`](../../screens/expense-taxonomy/expenseTaxonomy-list.screen.md#expense-taxonomy-list)

## Preconditions

- The Expense Taxonomy screen is open and at least one group is loaded in the hierarchy.
- Groups are collapsed unless they were expanded previously or automatically expanded after a category was added to them.

## Main Flow

1. A collapsed group row shows an expand control labelled `Expand <group name>` with a downward chevron; its category rows are hidden.
2. User clicks the expand control; the group's categories load on demand and appear indented below the group, the control changes to `Collapse <group name>` with an upward chevron, and the group becomes expanded.
3. User clicks the collapse control; the category rows are hidden while the group remains in the hierarchy, and the control reverts to `Expand <group name>`.
4. Expanding the same group again shows its previously loaded categories without removing them from the hierarchy.
5. Expanding and collapsing do not change the selected node or the Details panel.

## Form Input Values

None.

## Alternative Paths

### Group With No Categories

A group initially shows an expand control before its children have been checked. After the group's children are loaded and none exist, the expand control disappears and no category rows are shown.

### Automatic Expansion After Adding a Category

When a category is created in a group, that group is automatically expanded and its categories, including the new one, become visible. The creation steps are documented in [`app.flow.expense-taxonomy.create-category`](./expense-taxonomy-create-category.flow.md#create-expense-category).

### Interaction With Unsaved Changes

Expanding or collapsing a group does not select a node or open an editor, so it does not trigger the "Unsaved Changes" dialog and leaves any open editor untouched.

## Related Components

- [`app.component.hierarchy-panel`](../../../design_system/custom/hierarchy-panel.component.md#hierarchy-panel)
