# Application Shell

- ID: `app.screen.app.shell`
- Purpose: Persistent application chrome shared by all screens — top app bar, navigation sidebar, and the outlet where feature screens render.
- Layout: [`app.layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default, Navigation Drawer Open, Navigation Drawer Closed

## Components

- [`mui.component.appBar`](../../../3rd_party/mui/app-bar.component.md#app-bar)
- [`mui.component.drawer`](../../../3rd_party/mui/drawer.component.md#drawer)
- [`mui.component.listItem`](../../../3rd_party/mui/list-item.component.md#list-item)
- [`mui.component.typography`](../../../3rd_party/mui/typography.component.md#typography)

## Screenshots

### Desktop (1440×900)

![Application shell - desktop](./app-shell.screenshot-desktop.png)

### Tablet (834×1112)

![Application shell - tablet](./app-shell.screenshot-tablet.png)

### Mobile (390×844)

![Application shell - mobile](./app-shell.screenshot-mobile.png)

## Interactions

- Toggle sidebar: hamburger button in the app bar.
- Navigate to screen: click a sidebar item.

## Implementation

- Source: `budget-frontend/src/application/application_shell/application_shell.tsx`, `layout.tsx`, `navigation.ts`
