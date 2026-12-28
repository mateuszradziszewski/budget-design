# Alert

- ID: `mui.component.alert`
- Source: MUI
- Purpose: Inline message banner for validation errors, warnings, and snackbar feedback.

## Penpot Reference

Penpot reference file: [penpot.mui.alert](../../../penpot/budget-material-ui-components/alert.penpot.md#alert)

## Structure

| Element | Description |
|---|---|
| Inline form alert | Error-severity alert without a close action, shown in a stacked layout above form fields. |
| Snackbar alert | Alert inside a snackbar, with a close action and the snackbar message's severity (`info` or `error`). |
| Warning alert | Warning-severity alert shown in the Danger Zone of a taxonomy group that still contains categories. |

## Behavior

- Error alerts display form validation messages and disappear when the errors are resolved.
- Snackbar alerts display operation success and failure messages; the close action dismisses the message, while automatic dismissal is controlled by the snackbar.
- The warning alert replaces the Delete Group action when deletion is blocked, showing the heading "Delete Group" and the explanation "This group cannot be deleted because it still contains expense categories. Move or delete all categories first."
- Related application components: [`app.component.form-alerts`](../../application/components/form-alerts.component.md#form-alerts), [`app.component.snackbar-feedback`](../../application/components/snackbar-feedback.component.md#snackbar-feedback).
