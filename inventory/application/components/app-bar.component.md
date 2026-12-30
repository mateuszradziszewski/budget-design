# App Bar

- ID: `app.component.app-bar`
- Source: Custom
- Purpose: Top application bar with the navigation toggle, application branding, and theme mode toggle.

## Structure

| Element | Description |
|---|---|
| Navigation toggle | Menu button that toggles the navigation sidebar |
| Branding | Logo and application title ("budget-frontend") |
| Theme mode toggle | Icon button at the right edge |

## Variants

| Variant | Description |
|---|---|
| Default | Top application bar with the navigation toggle, application branding, and theme mode toggle. |

## States

| State | Reached When | Description |
|---|---|---|
| Default | Shown on every screen. | Displays the navigation toggle, branding ("budget-frontend"), and theme mode toggle. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Default | — | — | — |

## Components

- [`toolpad.component.dashboard-layout`](../../design_system/3rd_party/toolpad/dashboard-layout.component.md#dashboard-layout)
- [`mui.component.app-bar`](../../design_system/3rd_party/mui/app-bar.component.md#app-bar)

## Behavior

- Displayed across the top of the layout on every screen.
- The branding shows the application title.
