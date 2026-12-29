# Snackbar Feedback

- ID: `app.component.snackbar-feedback`
- Source: Custom
- Purpose: Application-wide transient message shown after operations succeed or fail.
- Composed components: [`mui.component.snackbar`](../../3rd_party/mui/snackbar.component.md#snackbar), [`mui.component.alert`](../../3rd_party/mui/alert.component.md#alert)

## Penpot Reference

Penpot reference file: [penpot.budget.snackbar-feedback](../../../penpot/budget/components/snackbar-feedback.penpot.md#snackbar-feedback)

## Structure

| Element | Description |
|---|---|
| Snackbar host | Contains one alert at a time and appears above the application content. |
| Feedback alert | Displays the message and a close action; severity is supplied with the message. |

## Behavior

- Displays one operation message at a time. A later message replaces the displayed message and severity.
- Automatically dismisses after 3000 ms. The close action also dismisses it immediately, as does Escape.
- Successful form operations are presented with info severity; failed operations are presented with error severity.
- Success and failure messages are used across account, wallet, and expense taxonomy forms and settings actions. Examples include "Bank account currency changed", "Wallet currency corrected", "Category updated", and their corresponding operation-failure messages.
- Messages are not tied to a single screen; the same snackbar host serves the whole application.
