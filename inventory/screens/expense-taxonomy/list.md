# Expense Taxonomy List

- ID: `expenseTaxonomy.list`
- Purpose: Display a hierarchical list of expense category groups and categories. The user can browse the tree, select a node to view/edit its details, and create, edit or delete groups and categories through dedicated dialogs.
- States: Default, Empty, Loading, Error, Node Selected

## Components

- [`app.sidebar`](../../components/application/sidebar.md#app-sidebar)
- [`app.hierarchyPanel`](../../components/application/hierarchy-panel.md#app-hierarchypanel)
- [`app.detailsPanel`](../../components/application/details-panel.md#app-detailspanel)
- [`mui.paper`](../../components/mui/paper.md#paper)
- [`mui.listItem`](../../components/mui/list-item.md#list-item)
- [`mui.chip`](../../components/mui/chip.md#chip)
- [`mui.dialog`](../../components/mui/dialog.md#dialog)
- [`mui.textField`](../../components/mui/text-field.md#text-field)
- [`mui.checkbox`](../../components/mui/checkbox.md#checkbox)
- [`mui.button`](../../components/mui/button.md#button)

## Interactions

- Create group: [`flow.expenseTaxonomy.createGroup`](../../flows/expense-taxonomy/create-group.md#create-expense-category-group)
- Create category: [`flow.expenseTaxonomy.createCategory`](../../flows/expense-taxonomy/create-category.md#create-expense-category)
- Edit node: [`flow.expenseTaxonomy.editNode`](../../flows/expense-taxonomy/edit-node.md#edit-expense-taxonomy-node)
- Delete node: [`flow.expenseTaxonomy.deleteNode`](../../flows/expense-taxonomy/delete-node.md#delete-expense-taxonomy-node)

## Implementation

- Source: `budget-frontend/src/features/expense-taxonomy/`
