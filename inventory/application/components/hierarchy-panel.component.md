# Hierarchy Panel

- ID: `app.hierarchyPanel`
- Type: Custom
- Purpose: Displays the expense taxonomy tree of groups and categories.
- Built on: [`mui.paper`](../../3rd_party/mui/paper.component.md#paper), [`mui.button`](../../3rd_party/mui/button.component.md#button)

## Used By

- [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)

## Structure

| Element | Description |
|---|---|
| Header | "Hierarchy" title and "Add Group" button |
| Tree | Hierarchical list of groups (roots) and categories (children) |
| Node row | Drag handle, expand/collapse control for groups, and node name |
| Essential indicator | Star icon with accessible label "Essential Cost of Living" on categories with `compulsoryCostOfLiving` |
| Add Category control | "Add Category" button associated with a group |
| Empty state | "No taxonomy groups" message when no groups exist |
| Loading state | Spinner with "Loading taxonomy..." |

## Behavior

- Clicking a node selects it and populates the details panel.
- Group nodes can be expanded/collapsed; expanding loads child nodes on demand.
- Selected nodes use a highlighted background; rows show a hover highlight.
- Drag-and-drop reorders sibling groups or categories and sends the corresponding reorder command.
- "Add Group" switches the details panel to the new group form; "Add Category" switches it to the new category form for that group.

## Implementation

- Source: `budget-frontend/src/application/features/expense_taxonomy_management/pages/hierarchy_panel.tsx`
- Shared tree component: `budget-frontend/src/framework/components/hierarchy/hierarchy.tsx`, `sortable_node.tsx`
