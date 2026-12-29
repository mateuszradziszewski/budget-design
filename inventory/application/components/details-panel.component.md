# Details Panel

- ID: `app.component.details-panel`
- Source: Custom
- Purpose: Displays the empty state or inline editor for the selected taxonomy node, or the form for creating a new group or category.
- Composed components: [`mui.component.paper`](../../3rd_party/mui/paper.component.md#paper), [`mui.component.text-field`](../../3rd_party/mui/text-field.component.md#text-field), [`mui.component.button`](../../3rd_party/mui/button.component.md#button), [`mui.component.dialog`](../../3rd_party/mui/dialog.component.md#dialog), [`mui.component.typography`](../../3rd_party/mui/typography.component.md#typography), [`app.component.interval-timeline`](./interval-timeline.component.md#interval-timeline), [`app.component.form-alerts`](./form-alerts.component.md#form-alerts), [`mui.component.checkbox`](../../3rd_party/mui/checkbox.component.md#checkbox), [`mui.component.date-time`](../../3rd_party/mui/date-time.component.md#date-time), [`mui.component.divider`](../../3rd_party/mui/divider.component.md#divider), [`mui.component.alert`](../../3rd_party/mui/alert.component.md#alert)

## Penpot Reference

Penpot reference file: [penpot.budget.details-panel](../../../penpot/budget/components/details-panel.penpot.md#details-panel)

## Structure

| Element | Description |
|---|---|
| Header | "Details" title |
| Empty state | Message "Select a group or category to edit." |
| Group editor | General form (Name, Description, Save) and Danger Zone (Delete Group or blocked-deletion warning) |
| Category editor | General form (Name, Description, disabled Group field, Essential Cost of Living checkbox, Save), Applicability timeline view and editor, and Danger Zone (Delete Category) |
| New node forms | "New Group" and "New Category" forms with Create and Cancel actions |
| Unsaved changes dialog | Confirmation dialog titled "Unsaved Changes" with "Discard" and "Cancel" actions |

## Behavior

- Editing is inline in the details panel; no modal editor dialogs are used for group or category editing.
- Selecting another node while an editor has unsaved changes opens the unsaved changes dialog before switching.
- The Danger Zone shows a delete action only when the group has no categories; otherwise it shows a warning message.
- Editing a category's applicability timeline is documented in [`app.flow.expense-taxonomy.edit-applicability-timeline`](../flows/expense-taxonomy/expense-taxonomy-edit-applicability-timeline.flow.md#edit-expense-category-applicability-timeline).
