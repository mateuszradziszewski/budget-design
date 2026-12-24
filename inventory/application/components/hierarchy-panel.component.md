# Hierarchy Panel

- ID: `app.component.hierarchyPanel`
- Source: Custom
- Purpose: Displays the expense taxonomy tree of groups and categories.
- Composed components: [`mui.component.paper`](../../3rd_party/mui/paper.component.md#paper), [`mui.component.button`](../../3rd_party/mui/button.component.md#button), [`mui.component.typography`](../../3rd_party/mui/typography.component.md#typography)

## Penpot Reference

- Frame: Not yet defined
- Status: Not yet defined

## Structure

| Element | Description |
|---|---|
| Header | "Hierarchy" title and "Add Group" button |
| Tree | Hierarchical list of groups (roots) and categories (children) |
| Node row | Drag handle, expand/collapse control for groups, and node name |
| Essential indicator | Star icon with accessible label "Essential Cost of Living" on categories marked as essential |
| Add Category control | "Add Category" button associated with a group |
| Empty state | "No taxonomy groups" message when no groups exist |
| Loading state | Spinner with "Loading taxonomy..." |

## Behavior

- Clicking a node selects it and populates the details panel.
- Group nodes can be expanded or collapsed; expanding loads child nodes on demand.
- Selected nodes use a highlighted background; rows show a hover highlight.
- Drag-and-drop reorders sibling groups or categories and persists the new order.
- "Add Group" switches the details panel to the new group form; "Add Category" switches it to the new category form for that group.

## Implementation

- Source: `budget-frontend/src/application/features/expense_taxonomy_management/pages/hierarchy_panel.tsx`
- Shared tree component: `budget-frontend/src/framework/components/hierarchy/hierarchy.tsx`, `sortable_node.tsx`
