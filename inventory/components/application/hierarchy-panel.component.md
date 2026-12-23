# Hierarchy Panel

- ID: `app.hierarchyPanel`
- Type: Custom
- Purpose: Displays the expense taxonomy tree of groups and categories.
- Built on: [`mui.paper`](../mui/paper.component.md#paper), [`mui.listItem`](../mui/list-item.component.md#list-item)

## Used By

- [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)

## Structure

| Element | Description |
|---|---|
| Tree | Hierarchical list of groups and categories |
| Node label | Category or group name |
| Essential indicator | Chip indicating compulsory cost of living |
| Actions header | "Add Group" and "Add Category" buttons |

## Behavior

- Supports expand/collapse of group nodes.
- Clicking a node selects it and populates the details panel.
- Hover highlights the node background.

## Implementation

- Source: `budget-frontend/src/features/expense-taxonomy/`
