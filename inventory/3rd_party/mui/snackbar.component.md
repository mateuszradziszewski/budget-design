# Snackbar

- ID: `mui.component.snackbar`
- Source: MUI
- Purpose: Transient message host used for application-wide operation feedback.

## Structure

| Element | Description |
|---|---|
| Snackbar host | Transient overlay containing one alert with a message and close action. |
| Alert content | Alert whose severity is supplied with the message (`info` for successful operations, `error` for failed operations). |

## Variants

| Variant | Description |
|---|---|
| Info Snackbar | Transient host showing an operation success message with info severity. |
| Error Snackbar | Transient host showing an operation failure message with error severity. |

## States

| State | Reached When | Description |
|---|---|---|
| Visible | A message is shown. | Displays one alert with the message and a close action. |
| Dismissed | After 3000 ms, the close action, or Escape. | The message is removed. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Info Snackbar | Visible | — | — | — |
| Info Snackbar | Dismissed | — | — | — |
| Error Snackbar | Visible | — | — | — |
| Error Snackbar | Dismissed | — | — | — |

## Behavior

- Automatically dismisses after 3000 ms.
- Can be dismissed immediately with the close action or with Escape.
- A newly shown message replaces the current message and severity.
- Application usage is described in [`app.component.snackbar-feedback`](../../application/components/snackbar-feedback.component.md#snackbar-feedback).
