# Details Panel

- ID: `app.component.details-panel`
- Source: Custom
- Purpose: Displays the empty state or inline editor for the selected taxonomy node, or the form for creating a new group or category.

## Structure

| Element | Description |
|---|---|
| Header | "Details" title |
| Empty state | Message "Select a group or category to edit." |
| Group editor | General form (Name, Description, Save) and Danger Zone (Delete Group or blocked-deletion warning) |
| Category editor | General form (Name, Description, disabled Group field, Essential Cost of Living checkbox, Save), Applicability timeline view and editor, and Danger Zone (Delete Category) |
| New node forms | "New Group" and "New Category" forms with Create and Cancel actions |
| Unsaved changes dialog | Confirmation dialog titled "Unsaved Changes" with "Discard" and "Cancel" actions |

## Variants

| Variant | Description |
|---|---|
| Default | Panel that shows either the empty state, an inline editor, or a new-node form in the Details area. |

## States

| State | Reached When | Description |
|---|---|---|
| Empty | No taxonomy node is selected. | Shows the "Details" title and the message "Select a group or category to edit." |
| Group Editor | A group node is selected. | Shows the General form (Name, Description, Save) and Danger Zone (Delete Group or blocked-deletion warning). |
| Category Editor | A category node is selected. | Shows the General form (Name, Description, disabled Group field, Essential Cost of Living checkbox, Save), Applicability timeline view and editor, and Danger Zone (Delete Category). |
| New Group Form | Adding a new group. | Shows the "New Group" form with Create and Cancel actions. |
| New Category Form | Adding a new category. | Shows the "New Category" form with Create and Cancel actions. |
| Unsaved Changes Dialog | Selecting another node or cancelling while an editor has unsaved changes. | Shows the "Unsaved Changes" confirmation dialog with Discard and Cancel actions. |

## Penpot Reference

- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Empty | — | — | — |
| Default | Group Editor | — | — | — |
| Default | Category Editor | — | — | — |
| Default | New Group Form | — | — | — |
| Default | New Category Form | — | — | — |
| Default | Unsaved Changes Dialog | — | — | — |

## Components

- [`mui.component.paper`](../../design_system/3rd_party/mui/paper/paper.component.md#paper)
- [`mui.component.text-field`](../../design_system/3rd_party/mui/text-field/text-field.component.md#text-field)
- [`mui.component.button`](../../design_system/3rd_party/mui/button/button.component.md#button)
- [`mui.component.dialog`](../../design_system/3rd_party/mui/dialog/dialog.component.md#dialog)
- [`mui.component.typography`](../../design_system/3rd_party/mui/typography/typography.component.md#typography)
- [`app.component.interval-timeline`](../../design_system/custom/interval-timeline.component.md#interval-timeline)
- [`app.component.form-alerts`](../../design_system/custom/form-alerts.component.md#form-alerts)
- [`mui.component.checkbox`](../../design_system/3rd_party/mui/checkbox/checkbox.component.md#checkbox)
- [`mui.component.date-time`](../../design_system/3rd_party/mui/date-time/date-time.component.md#date-time)
- [`mui.component.divider`](../../design_system/3rd_party/mui/divider/divider.component.md#divider)
- [`mui.component.alert`](../../design_system/3rd_party/mui/alert/alert.component.md#alert)

## Behavior

- Editing is inline in the details panel; no modal editor dialogs are used for group or category editing.
- Selecting another node while an editor has unsaved changes opens the unsaved changes dialog before switching.
- The Danger Zone shows a delete action only when the group has no categories; otherwise it shows a warning message.
- Editing a category's applicability timeline is documented in [`app.flow.expense-taxonomy.edit-applicability-timeline`](../flows/expense-taxonomy/expense-taxonomy-edit-applicability-timeline.flow.md#edit-expense-category-applicability-timeline).
