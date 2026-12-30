# Application Shell

- ID: `penpot.budget.application-shell`
- File: Budget
- File ID: missing
- Penpot Page: Screens/Application Shell
- Page ID: missing

## Overview

The Application Shell page contains the reconstructed baseline for the Budget application's application shell screen ([`app.screen.app.shell`](../../../inventory/application/screens/shell/app-shell/app-shell.screen.md#application-shell)) in its two documented states: Default (Navigation Drawer Closed) and Navigation Drawer Open. It reproduces the persistent shell at the desktop, tablet, and mobile viewports: the top app bar with the navigation toggle, the application logo and the "budget-frontend" title, and the theme mode toggle; the navigation sidebar (expanded on desktop, icon-only rail on tablet, hidden by default on mobile, and opened as an overlay navigation drawer on mobile); and the content region at the root screen showing the "Dashboard" breadcrumb and the "Dashboard" page heading with Dashboard as the active navigation item. The navigation drawer open state is reproduced at all three viewports as evidenced: the desktop and tablet frames show the expanded sidebar alongside the content, and the mobile frame shows the modal navigation overlay over a dimmed backdrop with the app bar remaining at the top.

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
