# App Bar

- ID: `app.appBar`
- Type: Custom
- Purpose: Top application bar with the navigation toggle, application branding, and theme mode toggle.
- Rendered by: Toolpad `DashboardLayout`

## Used By

- [`app.shell`](../../screens/shell/application.screen.md#application-shell)

## Structure

| Element | Description |
|---|---|
| Navigation toggle | Menu button that toggles the navigation sidebar |
| Branding | Logo and application title ("budget-frontend") |
| Theme mode toggle | Icon button at the right edge |

## Behavior

- Displayed across the top of the layout on every screen.
- The branding title is configured in `application_shell.tsx` (`BRANDING.title = "budget-frontend"`).

## Implementation

- Source: `budget-frontend/src/application/application_shell/application_shell.tsx` (branding), `layout.tsx` (Toolpad `DashboardLayout`)
