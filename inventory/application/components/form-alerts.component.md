# Form Alerts

- ID: `app.component.form-alerts`
- Source: Custom
- Purpose: Stacked inline error alerts shown at the top of forms for validation messages.
- Composed components: [`mui.component.alert`](../../3rd_party/mui/alert.component.md#alert)

## Penpot Reference

Penpot reference file: [penpot.budget.form-alerts](../../../penpot/budget/components/form-alerts.penpot.md#form-alerts)

## Structure

| Element | Description |
|---|---|
| Alert stack | Full-width vertical stack above the form fields. |
| Error alert | One error-severity alert per validation message currently reported by the form. |

## Behavior

- Renders no alert stack when the form has no validation errors.
- Shows current validation messages as error alerts above the form fields, including nested messages from object-level validation such as usage timeline and interval errors.
- Individual field errors also appear as inline error text below the corresponding field.
- The stack updates as validation re-runs and disappears when the errors are resolved.
- Used in the new-group form, new-category form, group editor, category editor general form, wallet record form, and wallet usage timeline editor.
