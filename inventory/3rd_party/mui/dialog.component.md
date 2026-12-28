# Dialog

- ID: `mui.component.dialog`
- Source: MUI
- Purpose: Modal dialog for confirmation prompts.

## Penpot Reference

Penpot reference file: [penpot.mui.dialog](../../../penpot/budget-material-ui-components/dialog.penpot.md#dialog)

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
