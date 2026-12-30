# Form Alerts

- ID: `app.component.form-alerts`
- Source: Custom
- Purpose: Stacked inline error alerts shown at the top of forms for validation messages.

## Structure

| Element | Description |
|---|---|
| Alert stack | Full-width vertical stack above the form fields. |
| Error alert | One error-severity alert per validation message currently reported by the form. |

## Variants

| Variant | Description |
|---|---|
| Default | Full-width stack of error alerts shown at the top of a form. |

## States

| State | Reached When | Description |
|---|---|---|
| Validation Error | Form validation reports one or more messages. | Shows one error alert per validation message above the form fields. |
| Hidden | The form has no validation errors. | No alert stack is rendered. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Validation Error | — | — | — |
| Default | Hidden | — | — | — |

## Components

- [`mui.component.alert`](../../design_system/3rd_party/mui/alert.component.md#alert)

## Behavior

- Renders no alert stack when the form has no validation errors.
- Shows current validation messages as error alerts above the form fields, including nested messages from object-level validation such as usage timeline and interval errors.
- Individual field errors also appear as inline error text below the corresponding field.
- The stack updates as validation re-runs and disappears when the errors are resolved.
- Used in the new-group form, new-category form, group editor, category editor general form, wallet record form, and wallet usage timeline editor.
