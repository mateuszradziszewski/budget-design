# Details Panel

- ID: `app.component.detailsPanel`
- Source: Custom
- Purpose: Displays the empty state or inline editor for the selected taxonomy node, or the form for creating a new group or category.
- Composed components: [`mui.component.paper`](../../3rd_party/mui/paper.component.md#paper), [`mui.component.textField`](../../3rd_party/mui/text-field.component.md#text-field), [`mui.component.button`](../../3rd_party/mui/button.component.md#button), [`mui.component.dialog`](../../3rd_party/mui/dialog.component.md#dialog), [`mui.component.typography`](../../3rd_party/mui/typography.component.md#typography)

## Penpot Reference

- Frame: Not yet defined
- Status: Not yet defined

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

## Implementation

- Source: `budget-frontend/src/application/features/expense_taxonomy_management/pages/details_panel.tsx`
- Editors: `group_editor.tsx`, `category_editor.tsx`, `create_group_form.tsx`, `create_category_form.tsx` in the same directory
