# App Bar

- ID: `app.component.appBar`
- Source: Custom
- Purpose: Top application bar with the navigation toggle, application branding, and theme mode toggle.
- Composed components: [`toolpad.component.dashboardLayout`](../../3rd_party/toolpad/dashboard-layout.component.md#dashboard-layout), [`mui.component.appBar`](../../3rd_party/mui/app-bar.component.md#app-bar)

## Penpot Reference

- Frame: Not yet defined
- Status: Not yet defined

## Structure

| Element | Description |
|---|---|
| Navigation toggle | Menu button that toggles the navigation sidebar |
| Branding | Logo and application title ("budget-frontend") |
| Theme mode toggle | Icon button at the right edge |

## Behavior

- Displayed across the top of the layout on every screen.
- The branding shows the application title.

## Implementation

- Source: `budget-frontend/src/application/application_shell/application_shell.tsx` (branding), `layout.tsx` (rendered within the application layout)
