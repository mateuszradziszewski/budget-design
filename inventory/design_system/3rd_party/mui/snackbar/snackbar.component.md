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
| default | The only variant of this component. |


## States

| State | Reached When | Description |
|---|---|---|
| default | The component is displayed. | The standard presentation. |


## Penpot Reference

- Page ID: `41d472b6-10a7-4a0f-86b8-d8871b6bda29`

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| default | default | [b90ab100-9dc0-418b-b9a5-12a5cf249875](penpot-exports/b90ab100-9dc0-418b-b9a5-12a5cf249875.penpot.png) | [b90ab100-9dc0-418b-b9a5-12a5cf249875](penpot-exports/b90ab100-9dc0-418b-b9a5-12a5cf249875.penpot.png) | [b90ab100-9dc0-418b-b9a5-12a5cf249875](penpot-exports/b90ab100-9dc0-418b-b9a5-12a5cf249875.penpot.png) |
| default | default | [4563de2d-27aa-4476-8406-919e863481dc](penpot-exports/4563de2d-27aa-4476-8406-919e863481dc.penpot.png) | [4563de2d-27aa-4476-8406-919e863481dc](penpot-exports/4563de2d-27aa-4476-8406-919e863481dc.penpot.png) | [4563de2d-27aa-4476-8406-919e863481dc](penpot-exports/4563de2d-27aa-4476-8406-919e863481dc.penpot.png) |
| default | default | [9e88f089-0a30-44d8-8c62-b172edfb8f4c](penpot-exports/9e88f089-0a30-44d8-8c62-b172edfb8f4c.penpot.png) | [9e88f089-0a30-44d8-8c62-b172edfb8f4c](penpot-exports/9e88f089-0a30-44d8-8c62-b172edfb8f4c.penpot.png) | [9e88f089-0a30-44d8-8c62-b172edfb8f4c](penpot-exports/9e88f089-0a30-44d8-8c62-b172edfb8f4c.penpot.png) |

## Behavior

- Automatically dismisses after 3000 ms.
- Can be dismissed immediately with the close action or with Escape.
- A newly shown message replaces the current message and severity.
- Application usage is described in [`app.component.snackbar-feedback`](../../../custom/snackbar-feedback.component.md#snackbar-feedback).
