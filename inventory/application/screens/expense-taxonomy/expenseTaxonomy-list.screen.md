# Expense Taxonomy List

- ID: `app.screen.expenseTaxonomy.list`
- Purpose: Display a hierarchical list of expense category groups and categories. The user can browse the tree, select a node to edit its details inline, add groups and categories, reorder siblings by drag-and-drop, and delete nodes.
- Layout: [`app.layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default, Empty, Loading, Node Selected, New Group Form, New Category Form, Unsaved Changes Dialog

## Components

- [`app.component.hierarchyPanel`](../../components/hierarchy-panel.component.md#hierarchy-panel)
- [`app.component.detailsPanel`](../../components/details-panel.component.md#details-panel)
- [`mui.component.typography`](../../../3rd_party/mui/typography.component.md#typography)
- [`mui.component.paper`](../../../3rd_party/mui/paper.component.md#paper)
- [`mui.component.dialog`](../../../3rd_party/mui/dialog.component.md#dialog)
- [`mui.component.textField`](../../../3rd_party/mui/text-field.component.md#text-field)
- [`mui.component.button`](../../../3rd_party/mui/button.component.md#button)

## Screenshots

### Desktop (1440×900)

![Expense Taxonomy list - desktop](./expenseTaxonomy-list.screenshot-desktop.png)

### Tablet (834×1112)

![Expense Taxonomy list - tablet](./expenseTaxonomy-list.screenshot-tablet.png)

### Mobile (390×844)

![Expense Taxonomy list - mobile](./expenseTaxonomy-list.screenshot-mobile.png)

## Interactions

- Create group: [`app.flow.expenseTaxonomy.createGroup`](../../flows/expense-taxonomy/expense-taxonomy-create-group.flow.md#create-expense-category-group)
- Create category: [`app.flow.expenseTaxonomy.createCategory`](../../flows/expense-taxonomy/expense-taxonomy-create-category.flow.md#create-expense-category)
- Edit node: [`app.flow.expenseTaxonomy.editNode`](../../flows/expense-taxonomy/expense-taxonomy-edit-node.flow.md#edit-expense-taxonomy-node)
- Delete node: [`app.flow.expenseTaxonomy.deleteNode`](../../flows/expense-taxonomy/expense-taxonomy-delete-node.flow.md#delete-expense-taxonomy-node)
- Reorder groups or sibling categories by drag-and-drop; the new order is persisted.
- Switching selection while an editor contains unsaved changes opens an "Unsaved Changes" confirmation dialog with "Discard" and "Cancel" actions.

## Implementation

- Source: `budget-frontend/src/application/features/expense_taxonomy_management/pages/expense_taxonomy_page.tsx`
