# Application Shell

- ID: `app.shell`
- Purpose: Persistent application chrome shared by all screens — top app bar, navigation drawer, toolbar actions, and the outlet where feature screens render.
- States: Default, Drawer Open, Drawer Closed

## Components

- [`app.sidebar`](../../components/application/sidebar.md#app-sidebar)
- [`app.appBar`](../../components/application/app-bar.md#app-appbar)
- [`mui.appBar`](../../components/mui/app-bar.md#app-bar)
- [`mui.drawer`](../../components/mui/drawer.md#drawer)
- [`mui.listItem`](../../components/mui/list-item.md#list-item)
- [`mui.typography`](../../components/mui/typography.md#typography)

## Interactions

- Toggle sidebar: hamburger button (mobile) or drawer toggle (desktop).
- Navigate to screen: click sidebar item.

## Implementation

- Source: `budget-frontend/src/framework/shell/`
