# Application Shell

- ID: `app.screen.app.shell`
- Purpose: Persistent application chrome shared by all screens — top app bar, navigation sidebar, and the outlet where feature screens render.
- Layout: [`app.layout.main`](../../../layouts/main.layout.md#main-layout)
- States: Default (Navigation Drawer Closed), Navigation Drawer Open

## Penpot Reference

Penpot reference file: [penpot.budget.application-shell](../../../../../penpot/budget/screens/application-shell.penpot.md#application-shell)

## States

| State | Reached When | Visible Content and Copy | Controls and Regions |
|---|---|---|---|
| **Default (Navigation Drawer Closed)** | Shown by default on every screen. | Top app bar with application branding (logo and "budget-frontend"). On desktop, the sidebar is expanded with the sections "Main items" (Dashboard) and "Settings" (Bank Accounts, Wallets, Expense Taxonomy) and a divider between them; on tablet, the sidebar is a collapsed icon-only rail; on mobile, the sidebar is hidden. At the root screen, the content region shows the "Dashboard" breadcrumb and page heading with the active navigation item highlighted. | Top app bar with navigation toggle at the left and theme-mode toggle at the right; navigation sidebar with navigation items; content region. |
| **Navigation Drawer Open** | On mobile, activating the navigation toggle in the app bar. | The navigation sidebar opens as a modal overlay over the content region, showing the sidebar sections, navigation items, and active-item highlight. | Modal navigation overlay; dismissing the overlay or toggling the navigation control closes it again. |

## Components

- [`mui.component.app-bar`](../../../../3rd_party/mui/app-bar.component.md#app-bar)
- [`mui.component.drawer`](../../../../3rd_party/mui/drawer.component.md#drawer)
- [`mui.component.list-item`](../../../../3rd_party/mui/list-item.component.md#list-item)
- [`mui.component.typography`](../../../../3rd_party/mui/typography.component.md#typography)

## Screenshots

Every documented state must be captured at all configured viewport types (desktop, tablet, mobile). Captured screenshots are linked below; states not yet captured are marked accordingly.

| State | Desktop | Tablet | Mobile |
|---|---|---|---|
| **Default (Navigation Drawer Closed)** | [Application shell - default desktop](./app-shell.screenshot-desktop.png) | [Application shell - default tablet](./app-shell.screenshot-tablet.png) | [Application shell - default mobile](./app-shell.screenshot-mobile.png) |
| **Navigation Drawer Open** | [Application shell - navigation drawer open desktop](./app-shell.navigation-drawer-open.screenshot-desktop.png) | [Application shell - navigation drawer open tablet](./app-shell.navigation-drawer-open.screenshot-tablet.png) | [Application shell - navigation drawer open mobile](./app-shell.navigation-drawer-open.screenshot-mobile.png) |

## Interactions

- Toggle sidebar: hamburger button in the app bar.
- Navigate to screen: click a sidebar item.
