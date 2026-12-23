# Expense Taxonomy List

- ID: `expenseTaxonomy.list`
- Purpose: Display a hierarchical list of expense category groups and categories. The user can browse the tree, select a node to view/edit its details, and create, edit or delete groups and categories through dedicated dialogs.
- Layout: [`layout.main`](../layouts/main.layout.md#layout-main)
- States: Default, Empty, Loading, Error, Node Selected

## Components

- [`app.sidebar`](../../components/application/sidebar.component.md#app-sidebar)
- [`app.hierarchyPanel`](../../components/application/hierarchy-panel.component.md#app-hierarchypanel)
- [`app.detailsPanel`](../../components/application/details-panel.component.md#app-detailspanel)
- [`mui.paper`](../../components/mui/paper.component.md#paper)
- [`mui.listItem`](../../components/mui/list-item.component.md#list-item)
- [`mui.chip`](../../components/mui/chip.component.md#chip)
- [`mui.dialog`](../../components/mui/dialog.component.md#dialog)
- [`mui.textField`](../../components/mui/text-field.component.md#text-field)
- [`mui.checkbox`](../../components/mui/checkbox.component.md#checkbox)
- [`mui.button`](../../components/mui/button.component.md#button)

## Screenshots

*Pending test data — requires expense taxonomy data in the database.*

## Interactions

- Create group: [`flow.expenseTaxonomy.createGroup`](../../flows/expense-taxonomy/create-group.flow.md#create-expense-category-group)
- Create category: [`flow.expenseTaxonomy.createCategory`](../../flows/expense-taxonomy/create-category.flow.md#create-expense-category)
- Edit node: [`flow.expenseTaxonomy.editNode`](../../flows/expense-taxonomy/edit-node.flow.md#edit-expense-taxonomy-node)
- Delete node: [`flow.expenseTaxonomy.deleteNode`](../../flows/expense-taxonomy/delete-node.flow.md#delete-expense-taxonomy-node)

## Implementation

- Source: `budget-frontend/src/features/expense-taxonomy/`
