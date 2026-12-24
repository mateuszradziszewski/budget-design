# Expense Taxonomy List

- ID: `expenseTaxonomy.list`
- Purpose: Display a hierarchical list of expense category groups and categories. The user can browse the tree, select a node to edit its details inline, add groups and categories, reorder siblings by drag-and-drop, and delete nodes.
- Layout: [`layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default, Empty, Loading, Node Selected, New Group Form, New Category Form, Unsaved Changes Dialog

## Components

- [`app.hierarchyPanel`](../../components/hierarchy-panel.component.md#hierarchy-panel)
- [`app.detailsPanel`](../../components/details-panel.component.md#details-panel)
- [`mui.paper`](../../../3rd_party/mui/paper.component.md#paper)
- [`mui.dialog`](../../../3rd_party/mui/dialog.component.md#dialog)
- [`mui.textField`](../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.button`](../../../3rd_party/mui/button.component.md#button)

## Screenshots

### Desktop (1440×900)

![Expense Taxonomy list - desktop](./list-desktop.png)

### Tablet (834×1112)

![Expense Taxonomy list - tablet](./list-tablet.png)

### Mobile (390×844)

![Expense Taxonomy list - mobile](./list-mobile.png)

## Interactions

- Create group: [`flow.expenseTaxonomy.createGroup`](../../flows/expense-taxonomy/create-group.flow.md#create-expense-category-group)
- Create category: [`flow.expenseTaxonomy.createCategory`](../../flows/expense-taxonomy/create-category.flow.md#create-expense-category)
- Edit node: [`flow.expenseTaxonomy.editNode`](../../flows/expense-taxonomy/edit-node.flow.md#edit-expense-taxonomy-node)
- Delete node: [`flow.expenseTaxonomy.deleteNode`](../../flows/expense-taxonomy/delete-node.flow.md#delete-expense-taxonomy-node)
- Reorder groups or sibling categories by drag-and-drop; the application sends reorder commands.
- Switching selection while an editor contains unsaved changes opens an "Unsaved Changes" confirmation dialog with "Discard" and "Cancel" actions.

## Implementation

- Source: `budget-frontend/src/application/features/expense_taxonomy_management/pages/expense_taxonomy_page.tsx`
