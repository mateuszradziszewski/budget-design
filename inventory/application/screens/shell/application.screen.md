# Application Shell

- ID: `app.shell`
- Purpose: Persistent application chrome shared by all screens — top app bar, navigation sidebar, and the outlet where feature screens render.
- Layout: [`layout.main`](../../layouts/main.layout.md#main-layout)
- States: Default, Navigation Drawer Open, Navigation Drawer Closed

## Components

- [`mui.appBar`](../../../3rd_party/mui/app-bar.component.md#app-bar)
- [`mui.drawer`](../../../3rd_party/mui/drawer.component.md#drawer)
- [`mui.listItem`](../../../3rd_party/mui/list-item.component.md#list-item)
- [`mui.typography`](../../../3rd_party/mui/typography.component.md#typography)

## Screenshots

### Desktop (1440×900)

![Application shell - desktop](./application-desktop.png)

### Tablet (834×1112)

![Application shell - tablet](./application-tablet.png)

### Mobile (390×844)

![Application shell - mobile](./application-mobile.png)

## Interactions

- Toggle sidebar: hamburger button in the app bar.
- Navigate to screen: click a sidebar item.

## Implementation

- Source: `budget-frontend/src/application/application_shell/application_shell.tsx`, `layout.tsx`, `navigation.ts`
