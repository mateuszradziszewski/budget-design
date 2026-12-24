# Details Panel

- ID: `app.detailsPanel`
- Type: Custom
- Purpose: Displays the empty state or inline editor for the selected taxonomy node, or the form for creating a new group/category.
- Built on: [`mui.paper`](../../3rd_party/mui/paper.component.md#paper), [`mui.textField`](../../3rd_party/mui/text-field.component.md#text-field), [`mui.button`](../../3rd_party/mui/button.component.md#button), [`mui.dialog`](../../3rd_party/mui/dialog.component.md#dialog)

## Used By

- [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)

## Structure

| Element | Description |
|---|---|
| Header | "Details" title |
| Empty state | Message "Select a group or category to edit." |
| Group editor | General form (Name, Description, Save) and Danger Zone (Delete Group or blocked-deletion warning) |
| Category editor | General form (Name, Description, disabled Group field, Essential Cost of Living checkbox, Save), Applicability timeline view/editor, and Danger Zone (Delete Category) |
| New node forms | "New Group" and "New Category" forms with Create and Cancel actions |
| Unsaved changes dialog | Confirmation dialog titled "Unsaved Changes" with "Discard" and "Cancel" actions |

## Behavior

- Editing is inline in the details panel; no modal editor dialogs are used for group or category editing.
- Selecting another node while an editor has unsaved changes opens the unsaved changes dialog before switching.
- Danger Zone shows a Delete Group button only when the group has no categories; otherwise it shows a warning alert.

## Implementation

- Source: `budget-frontend/src/application/features/expense_taxonomy_management/pages/details_panel.tsx`
- Editors: `group_editor.tsx`, `category_editor.tsx`, `create_group_form.tsx`, `create_category_form.tsx` in the same directory
