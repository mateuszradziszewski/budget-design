# Details Panel

- ID: `app.detailsPanel`
- Type: Custom
- Purpose: Displays read-only details and editable fields for the selected taxonomy node.
- Built on: [`mui.paper`](../mui/paper.component.md#paper), [`mui.textField`](../mui/text-field.component.md#text-field)

## Used By

- [`expenseTaxonomy.list`](../../screens/expense-taxonomy/list.screen.md#expense-taxonomy-list)

## Structure

| Element | Description |
|---|---|
| Heading | Selected node name |
| Fields | Editable properties of the selected group or category |
| Actions | Edit, Delete buttons |

## Behavior

- Empty state when no node is selected ("Select a group or category to edit.").
- Populates with node details when a node is selected.
- Edit opens a dialog; Delete opens a confirmation dialog.

## Implementation

- Source: `budget-frontend/src/features/expense-taxonomy/`
