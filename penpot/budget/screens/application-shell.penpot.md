# Application Shell

- ID: `penpot.budget.application-shell`
- File: Budget
- File ID: `abd6e11f-0a53-80b6-8009-1c2fe899ccb5`
- Penpot Page: Screens/Application Shell
- Page ID: `cadf1b11-0513-80dd-8009-2aa47b094f98`

## Overview

The Application Shell page contains the reconstructed baseline for the Budget application's application shell screen ([`app.screen.app.shell`](../../../inventory/application/screens/shell/app-shell/app-shell.screen.md#application-shell)) in its two documented states: Default (Navigation Drawer Closed) and Navigation Drawer Open. It reproduces the persistent shell at the desktop, tablet, and mobile viewports: the top app bar with the navigation toggle, the application logo and the "budget-frontend" title, and the theme mode toggle; the navigation sidebar (expanded on desktop, icon-only rail on tablet, hidden by default on mobile, and opened as an overlay navigation drawer on mobile); and the content region at the root screen showing the "Dashboard" breadcrumb and the "Dashboard" page heading with Dashboard as the active navigation item. The navigation drawer open state is reproduced at all three viewports as evidenced: the desktop and tablet frames show the expanded sidebar alongside the content, and the mobile frame shows the modal navigation overlay over a dimmed backdrop with the app bar remaining at the top.

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `cadf1b11-0513-80dd-8009-2ab168687800` | `app.screen.app.shell-desktop` | Desktop viewport, Default (Navigation Drawer Closed): app bar, expanded sidebar with Main items (active Dashboard) and Settings sections, and the content region with the Dashboard breadcrumb and heading. |
| `cadf1b11-0513-80dd-8009-2ab16d678a13` | `app.screen.app.shell-tablet` | Tablet viewport, Default (Navigation Drawer Closed): app bar, collapsed icon-only sidebar rail with the active Dashboard highlight, and the content region with the Dashboard breadcrumb and heading. |
| `cadf1b11-0513-80dd-8009-2ab170f1c7a4` | `app.screen.app.shell-mobile` | Mobile viewport, Default (Navigation Drawer Closed): app bar with the navigation toggle, branding, and theme mode toggle; no persistent sidebar; content region with the Dashboard breadcrumb and heading. |
| `cadf1b11-0513-80dd-8009-2ab17462e83e` | `app.screen.app.shell.navigation-drawer-open-desktop` | Desktop viewport, Navigation Drawer Open: expanded sidebar with the navigation sections and active Dashboard item alongside the Dashboard content region; as evidenced, the desktop layout matches the default state. |
| `cadf1b11-0513-80dd-8009-2ab1784c2325` | `app.screen.app.shell.navigation-drawer-open-tablet` | Tablet viewport, Navigation Drawer Open: expanded navigation sidebar with section headers, divider, and labeled items (active Dashboard) alongside the Dashboard content region. |
| `cadf1b11-0513-80dd-8009-2ab17c2b9b16` | `app.screen.app.shell.navigation-drawer-open-mobile` | Mobile viewport, Navigation Drawer Open: modal navigation overlay drawer with section headers, divider, and labeled items (active Dashboard) over a dimmed backdrop, with the app bar fixed at the top. |
