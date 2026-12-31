# Expense Taxonomy List

- ID: `app.screen.expense-taxonomy.list`
- Purpose: Display a hierarchical list of expense category groups and categories. The user can browse the tree, select a node to edit its details inline, add groups and categories, reorder siblings by drag-and-drop, and delete nodes.
- Layout: [`app.layout.main`](../../../layouts/main.layout.md#main-layout)

## States

| State | Reached When | Visible Content and Copy | Controls and Regions |
|---|---|---|---|
| **Default** | Opening the Expense Taxonomy screen when groups exist. | The content area shows the breadcrumb "Dashboard / Expense Taxonomy", the "Expense Taxonomy" page heading, and the Hierarchy and Details panels side by side. The Hierarchy panel has the "Hierarchy" title and lists group nodes; expanded groups show category rows, with a star icon labelled "Essential Cost of Living" on categories marked as essential. The Details panel shows the title "Details" and the prompt "Select a group or category to edit." | "Add Group" button; expand/collapse controls and drag handles on hierarchy nodes; selectable hierarchy nodes. |
| **Empty** | When no taxonomy groups exist. | The Hierarchy panel shows the message "No taxonomy groups"; the Details panel shows "Select a group or category to edit." | "Add Group" button remains available. |
| **Loading** | While the taxonomy is loading. | The Hierarchy panel shows a centered spinner with the message "Loading taxonomy..."; the Details panel shows "Select a group or category to edit." | None; hierarchy content is not shown yet. |
| **Node Selected (Group or Category)** | Selecting a group or category node in the hierarchy. | The selected node's row is highlighted and the Details panel shows an inline editor (no modal dialog). For a group, the Details panel shows a "General" card with Name and Description fields and a Save button, followed by a "Danger Zone" card. The Danger Zone shows a "Delete Group" label and an error-coloured "Delete Group" button when the group has no categories; when the group still contains categories, it instead shows a warning titled "Delete Group" with the message "This group cannot be deleted because it still contains expense categories. Move or delete all categories first." and no delete button. For a category, the Details panel shows a "General" card with Name, Description, a disabled Group field with the helper text "Moving categories between groups is not yet supported", an "Essential Cost of Living" checkbox, and a Save button; an "Applicability" card with the interval timeline view and an "Edit Timeline" button; and a "Danger Zone" card with a "Delete Category" label and an error-coloured "Delete Category" button. | Name and Description inputs; Save button; "Delete Group" button when the group has no categories or "Delete Category" button; disabled Group field; "Essential Cost of Living" checkbox; "Edit Timeline" button. |
| **New Group Form** | Adding a new group. | The Details panel shows the "New Group" title with Name and Description fields. | Name and Description fields; "Create" and "Cancel" buttons. |
| **New Category Form** | Adding a new category. | The Details panel shows the "New Category" title with Name and Description fields, a disabled Group field prefilled with the parent group, an "Essential Cost of Living" checkbox, an "Applicability Timeline" label, and an interval editor starting with one empty interval card ("Start Date (Optional)", "End Date (Optional)"). | Name, Description, disabled Group field, "Essential Cost of Living" checkbox, interval editor; "Create" and "Cancel" buttons. |
| **Timeline Editing** | Clicking "Edit Timeline" on a selected category. | The Applicability card expands with the interval editor: each interval card shows a coloured dot, its label (for example "Applicability interval 1"), a delete control, and enabled "Start Date (Optional)" and "End Date (Optional)" fields; below are an "Add Interval" button and "Save Timeline" and "Cancel" buttons. Clicking an interval in the timeline view scrolls to and highlights the matching editor card. | Interval "Start Date (Optional)" and "End Date (Optional)" fields; per-interval delete control; "Add Interval", "Save Timeline", and "Cancel" buttons. Cancel restores the previous timeline. |
| **Validation Error** | Entering invalid values in the Details panel editors. | Form validation errors are shown in the Details panel. Name is required (maximum 255 characters), Description has a maximum of 1024 characters, and the applicability timeline requires at least one interval. | Submission is blocked while values are invalid. |
| **Unsaved Changes Dialog** | Selecting another node or cancelling while an editor has unsaved changes. | A modal confirmation dialog titled "Unsaved Changes" shows the message "You have unsaved changes. If you leave, they will be discarded." | "Discard" confirming action discards the edits and completes the selection change; "Cancel" keeps the editor open. |

## Penpot Reference

- Page ID: missing

| State | Desktop | Tablet | Mobile |
|---|---|---|---|
| Default | — | — | — |
| Empty | — | — | — |
| Loading | — | — | — |
| Node Selected (Group or Category) | — | — | — |
| New Group Form | — | — | — |
| New Category Form | — | — | — |
| Timeline Editing | — | — | — |
| Validation Error | — | — | — |
| Unsaved Changes Dialog | — | — | — |

## Screenshots

| State | Desktop | Tablet | Mobile |
|---|---|---|---|
| **Default** | [Expense Taxonomy list - default desktop](./expenseTaxonomy-list.screenshot-desktop.png) | [Expense Taxonomy list - default tablet](./expenseTaxonomy-list.screenshot-tablet.png) | [Expense Taxonomy list - default mobile](./expenseTaxonomy-list.screenshot-mobile.png) |
| **Empty** | [Expense Taxonomy list - empty desktop](./expenseTaxonomy-list.empty.screenshot-desktop.png) | [Expense Taxonomy list - empty tablet](./expenseTaxonomy-list.empty.screenshot-tablet.png) | [Expense Taxonomy list - empty mobile](./expenseTaxonomy-list.empty.screenshot-mobile.png) |
| **Loading** | [Expense Taxonomy list - loading desktop](./expenseTaxonomy-list.loading.screenshot-desktop.png) | [Expense Taxonomy list - loading tablet](./expenseTaxonomy-list.loading.screenshot-tablet.png) | [Expense Taxonomy list - loading mobile](./expenseTaxonomy-list.loading.screenshot-mobile.png) |
| **Node Selected (Group or Category)** | [Expense Taxonomy list - node selected desktop](./expenseTaxonomy-list.node-selected.screenshot-desktop.png) | [Expense Taxonomy list - node selected tablet](./expenseTaxonomy-list.node-selected.screenshot-tablet.png) | [Expense Taxonomy list - node selected mobile](./expenseTaxonomy-list.node-selected.screenshot-mobile.png) |
| **New Group Form** | [Expense Taxonomy list - new group form desktop](./expenseTaxonomy-list.new-group-form.screenshot-desktop.png) | [Expense Taxonomy list - new group form tablet](./expenseTaxonomy-list.new-group-form.screenshot-tablet.png) | [Expense Taxonomy list - new group form mobile](./expenseTaxonomy-list.new-group-form.screenshot-mobile.png) |
| **New Category Form** | [Expense Taxonomy list - new category form desktop](./expenseTaxonomy-list.new-category-form.screenshot-desktop.png) | [Expense Taxonomy list - new category form tablet](./expenseTaxonomy-list.new-category-form.screenshot-tablet.png) | [Expense Taxonomy list - new category form mobile](./expenseTaxonomy-list.new-category-form.screenshot-mobile.png) |
| **Timeline Editing** | [Expense Taxonomy list - timeline editing desktop](./expenseTaxonomy-list.timeline-editing.screenshot-desktop.png) | [Expense Taxonomy list - timeline editing tablet](./expenseTaxonomy-list.timeline-editing.screenshot-tablet.png) | [Expense Taxonomy list - timeline editing mobile](./expenseTaxonomy-list.timeline-editing.screenshot-mobile.png) |
| **Validation Error** | [Expense Taxonomy list - validation error desktop](./expenseTaxonomy-list.validation-error.screenshot-desktop.png) | [Expense Taxonomy list - validation error tablet](./expenseTaxonomy-list.validation-error.screenshot-tablet.png) | [Expense Taxonomy list - validation error mobile](./expenseTaxonomy-list.validation-error.screenshot-mobile.png) |
| **Unsaved Changes Dialog** | [Expense Taxonomy list - unsaved changes dialog desktop](./expenseTaxonomy-list.unsaved-changes-dialog.screenshot-desktop.png) | [Expense Taxonomy list - unsaved changes dialog tablet](./expenseTaxonomy-list.unsaved-changes-dialog.screenshot-tablet.png) | [Expense Taxonomy list - unsaved changes dialog mobile](./expenseTaxonomy-list.unsaved-changes-dialog.screenshot-mobile.png) |

## Components

- [`app.component.hierarchy-panel`](../../../components/hierarchy-panel.component.md#hierarchy-panel)
- [`app.component.details-panel`](../../../components/details-panel.component.md#details-panel)
- [`app.component.interval-timeline`](../../../../design_system/custom/interval-timeline.component.md#interval-timeline)
- [`app.component.form-alerts`](../../../../design_system/custom/form-alerts.component.md#form-alerts)
- [`app.component.snackbar-feedback`](../../../../design_system/custom/snackbar-feedback.component.md#snackbar-feedback)
- [`mui.component.typography`](../../../../design_system/3rd_party/mui/typography/typography.component.md#typography)
- [`mui.component.paper`](../../../../design_system/3rd_party/mui/paper/paper.component.md#paper)
- [`mui.component.dialog`](../../../../design_system/3rd_party/mui/dialog/dialog.component.md#dialog)
- [`mui.component.text-field`](../../../../design_system/3rd_party/mui/text-field/text-field.component.md#text-field)
- [`mui.component.button`](../../../../design_system/3rd_party/mui/button/button.component.md#button)
- [`mui.component.checkbox`](../../../../design_system/3rd_party/mui/checkbox/checkbox.component.md#checkbox)
- [`mui.component.date-time`](../../../../design_system/3rd_party/mui/date-time/date-time.component.md#date-time)
- [`mui.component.divider`](../../../../design_system/3rd_party/mui/divider/divider.component.md#divider)
- [`mui.component.alert`](../../../../design_system/3rd_party/mui/alert/alert.component.md#alert)

## Interactions

- Create group: [`app.flow.expense-taxonomy.create-group`](../../../flows/expense-taxonomy/expense-taxonomy-create-group.flow.md#create-expense-category-group)
- Create category: [`app.flow.expense-taxonomy.create-category`](../../../flows/expense-taxonomy/expense-taxonomy-create-category.flow.md#create-expense-category)
- Edit node: [`app.flow.expense-taxonomy.edit-node`](../../../flows/expense-taxonomy/expense-taxonomy-edit-node.flow.md#edit-expense-taxonomy-node)
- Delete node: [`app.flow.expense-taxonomy.delete-node`](../../../flows/expense-taxonomy/expense-taxonomy-delete-node.flow.md#delete-expense-taxonomy-node)
- Reorder node: [`app.flow.expense-taxonomy.reorder-node`](../../../flows/expense-taxonomy/expense-taxonomy-reorder-node.flow.md#reorder-expense-taxonomy-node)
- Expand or collapse group: [`app.flow.expense-taxonomy.expand-collapse-group`](../../../flows/expense-taxonomy/expense-taxonomy-expand-collapse-group.flow.md#expand-or-collapse-expense-taxonomy-group)
- Edit applicability timeline: [`app.flow.expense-taxonomy.edit-applicability-timeline`](../../../flows/expense-taxonomy/expense-taxonomy-edit-applicability-timeline.flow.md#edit-expense-category-applicability-timeline)
- Switching selection while an editor contains unsaved changes opens an "Unsaved Changes" confirmation dialog with "Discard" and "Cancel" actions.
