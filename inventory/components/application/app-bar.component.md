# App Bar

- ID: `app.appBar`
- Type: Custom
- Purpose: Top application bar with title, navigation toggle, and user actions.
- Built on: [`mui.appBar`](../mui/app-bar.component.md#app-bar)

## Used By

- [`app.shell`](../../screens/shell/application.screen.md#application-shell)

## Structure

| Element | Description |
|---|---|
| Title | Application name ("Budget") |
| Hamburger | Mobile navigation toggle |
| Actions | User profile and settings |

## Behavior

- Fixed to the top of the viewport.
- Contains the drawer toggle button on mobile.

## Implementation

- Source: `budget-frontend/src/framework/shell/`
