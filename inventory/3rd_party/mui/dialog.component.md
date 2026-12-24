# Dialog

- ID: `mui.component.dialog`
- Source: MUI
- Purpose: Modal dialog for confirmation prompts.

## Penpot Reference

- Frame: Not yet defined
- Status: Not yet defined
## Structure

| Element | Description |
|---|---|
| Title | Dialog heading identifying the prompt |
| Message | Explanatory text for the confirmation |
| Confirm action | Error-coloured filled button for the confirming action |
| Cancel action | Default button that dismisses the dialog |

## Behavior

- Used for confirmation prompts only; create and edit forms are not rendered in dialogs.
- Prompts appear for bank account closure and reopening, wallet currency and usage timeline changes, wallet removal, and discarding unsaved taxonomy changes.
- Dismissing or cancelling the dialog closes it without applying the change.
- Confirming closes the dialog and applies the action.

## Implementation

- Source: `@mui/material/Dialog`
- Note: used through the shared confirmation dialog component (`Dialog`, `DialogTitle`, `DialogContent`, `DialogContentText`, `DialogActions`).
