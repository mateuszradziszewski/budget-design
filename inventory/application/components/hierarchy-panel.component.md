# Hierarchy Panel

- ID: `app.component.hierarchy-panel`
- Source: Custom
- Purpose: Displays the expense taxonomy tree of groups and categories.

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

## Variants

| Variant | Description |
|---|---|
| Default | Expense taxonomy tree panel with a header and tree content. |

## States

| State | Reached When | Description |
|---|---|---|
| Loading | Taxonomy data is loading. | Shows a spinner with "Loading taxonomy...". |
| Empty | No taxonomy groups exist. | Shows "No taxonomy groups". |
| Default | Taxonomy is loaded with no node selected. | Shows the "Hierarchy" header, "Add Group" button, and group rows; expanded groups show category rows. |
| Expanded | A group is expanded. | Shows the group's category rows loaded on demand. |
| Node Selected | A node is selected. | Highlights the selected row; selection populates the details panel. |
| Reordered | Dragging a node reorders siblings. | Persists the new order of sibling groups or categories. |

## Penpot Reference

- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Loading | — | — | — |
| Default | Empty | — | — | — |
| Default | Default | — | — | — |
| Default | Expanded | — | — | — |
| Default | Node Selected | — | — | — |
| Default | Reordered | — | — | — |

## Components

- [`mui.component.paper`](../../design_system/3rd_party/mui/paper/paper.component.md#paper)
- [`mui.component.button`](../../design_system/3rd_party/mui/button/button.component.md#button)
- [`mui.component.typography`](../../design_system/3rd_party/mui/typography/typography.component.md#typography)

## Behavior

- Clicking a node selects it and populates the details panel.
- Group nodes can be expanded or collapsed; expanding loads child nodes on demand. See [`app.flow.expense-taxonomy.expand-collapse-group`](../flows/expense-taxonomy/expense-taxonomy-expand-collapse-group.flow.md#expand-or-collapse-expense-taxonomy-group).
- Selected nodes use a highlighted background; rows show a hover highlight.
- Drag-and-drop reorders sibling groups or categories and persists the new order. See [`app.flow.expense-taxonomy.reorder-node`](../flows/expense-taxonomy/expense-taxonomy-reorder-node.flow.md#reorder-expense-taxonomy-node).
- "Add Group" switches the details panel to the new group form; "Add Category" switches it to the new category form for that group.
