# Application Shell

- ID: `app.shell`
- Purpose: Persistent application chrome shared by all screens — top app bar, navigation drawer, toolbar actions, and the outlet where feature screens render.
- Layout: [`layout.main`](../layouts/main.layout.md#layout-main)
- States: Default, Drawer Open, Drawer Closed

## Components

- [`app.sidebar`](../../components/application/sidebar.component.md#app-sidebar)
- [`app.appBar`](../../components/application/app-bar.component.md#app-appbar)
- [`mui.appBar`](../../components/mui/app-bar.component.md#app-bar)
- [`mui.drawer`](../../components/mui/drawer.component.md#drawer)
- [`mui.listItem`](../../components/mui/list-item.component.md#list-item)
- [`mui.typography`](../../components/mui/typography.component.md#typography)

## Screenshots

### Desktop (1440×900)

![Application shell - desktop](./application-desktop.png)

### Tablet (834×1112)

![Application shell - tablet](./application-tablet.png)

### Mobile (390×844)

![Application shell - mobile](./application-mobile.png)

## Interactions

- Toggle sidebar: hamburger button (mobile) or drawer toggle (desktop).
- Navigate to screen: click sidebar item.

## Implementation

- Source: `budget-frontend/src/framework/shell/`
