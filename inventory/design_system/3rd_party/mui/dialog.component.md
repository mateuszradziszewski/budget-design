# Dialog

- ID: `mui.component.dialog`
- Source: MUI
- Purpose: Modal dialog for confirmation prompts.

## Structure

| Element | Description |
|---|---|
| Title | Dialog heading identifying the prompt |
| Message | Explanatory text for the confirmation |
| Confirm action | Error-coloured filled button for the confirming action |
| Cancel action | Default button that dismisses the dialog |

## Variants

| Variant | Description |
|---|---|
| Confirmation Dialog | Modal dialog with a title, explanatory message, error-coloured confirm action, and cancel action. |

## States

| State | Reached When | Description |
|---|---|---|
| Open | A confirmation prompt is active. | Shows the dialog over a dimmed background; dismissing or cancelling closes it without applying the change. |
| Closed | No confirmation prompt is active. | The dialog is not shown. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Confirmation Dialog | Open | — | — | — |
| Confirmation Dialog | Closed | — | — | — |

## Behavior

- Used for confirmation prompts only; create and edit forms are not rendered in dialogs.
- Prompts appear for bank account closure and reopening, wallet currency and usage timeline changes, wallet removal, and discarding unsaved taxonomy changes.
- Dismissing or cancelling the dialog closes it without applying the change.
- Confirming closes the dialog and applies the action.
