# Snackbar

- ID: `mui.component.snackbar`
- Source: MUI
- Purpose: Transient message host used for application-wide operation feedback.

## Penpot Reference

Penpot reference file: [penpot.mui.snackbar](../../../penpot/budget-material-ui-components/snackbar.penpot.md#snackbar)

## Structure

| Element | Description |
|---|---|
| Snackbar host | Transient overlay containing one alert with a message and close action. |
| Alert content | Alert whose severity is supplied with the message (`info` for successful operations, `error` for failed operations). |

## Behavior

- Automatically dismisses after 3000 ms.
- Can be dismissed immediately with the close action or with Escape.
- A newly shown message replaces the current message and severity.
- Application usage is described in [`app.component.snackbar-feedback`](../../application/components/snackbar-feedback.component.md#snackbar-feedback).
