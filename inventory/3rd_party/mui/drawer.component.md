# Drawer

- ID: `mui.drawer`
- Type: MUI
- Purpose: Navigation drawer for primary application navigation.
- Implementation: `@mui/material/Drawer` (rendered indirectly by Toolpad `DashboardLayout`; not directly imported in application source)
- Design System Reference: MUI standard `Drawer`

## Application Usage

| Mode | Usage |
|---|---|
| Dashboard navigation | The application navigation sidebar is rendered by `@toolpad/core` `DashboardLayout` from the `NAVIGATION` configuration |

Observed responsive presentation: expanded sidebar on desktop, collapsed icon-only rail on tablet, and hidden/overlay navigation on mobile toggled from the app bar. No direct `Drawer` usage or customization was found in the application source.
