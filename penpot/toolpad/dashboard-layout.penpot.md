# Dashboard Layout

- ID: `penpot.toolpad.dashboard-layout`
- File: Toolpad
- File ID: `f58314f6-2d68-802a-8009-25471b6eac23`
- Page ID: `f58314f6-2d68-802a-8009-25471b6eac24`

## Overview

The Dashboard Layout page contains the Toolpad `DashboardLayout` component design. It defines the persistent application chrome: the top app bar, the responsive navigation sidebar, and the content region. Three viewport-variant frames cover desktop (expanded sidebar), tablet (collapsed icon-only rail), and mobile (overlay navigation).

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `66d1fee0-31ae-80b4-8009-254e10e32795` | `dashboardLayout-desktop` | Desktop viewport with the full expanded navigation sidebar showing section headers, divider, and all navigation items (Dashboard, Bank Accounts, Wallets, Expense Taxonomy). Content area displays a breadcrumb and page title. App bar at the top contains the menu toggle, logo, application title, and theme toggle. |
| `e98df511-0f51-802f-8009-256a11e8cfa4` | `dashboardLayout-tablet` | Tablet viewport with the navigation sidebar collapsed to an icon-only rail. Content area and app bar mirror the desktop layout at the narrower width. |
| `e98df511-0f51-802f-8009-256a13a1a46e` | `dashboardLayout-mobile` | Mobile viewport with no visible sidebar; navigation is accessed via the app bar menu toggle as an overlay. Content area and app bar adapt to the narrow width. |
