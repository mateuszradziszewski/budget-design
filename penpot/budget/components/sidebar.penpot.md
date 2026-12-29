# Sidebar

- ID: `penpot.budget.sidebar`
- File: Budget
- File ID: `abd6e11f-0a53-80b6-8009-1c2fe899ccb5`
- Penpot Page: Components/Sidebar
- Page ID: `cadf1b11-0513-80dd-8009-2a9402381f3b`

## Overview

The Sidebar page contains the reconstructed baseline for the Budget application's Sidebar component ([`app.component.sidebar`](../../../inventory/application/components/sidebar.component.md#sidebar)). It reproduces the implemented navigation sidebar as observed in the application shell: the expanded sidebar with the "Main items" and "Settings" section headers, the divider between them, the navigation items Dashboard, Bank Accounts, Wallets, and Expense Taxonomy with their icons, and the active-item highlight on Dashboard. The tablet frame reproduces the collapsed icon-only rail. The mobile frame reproduces the navigation overlay (drawer) opened over a dimmed backdrop, as evidenced in the shell's navigation drawer open state. Only the sidebar component is reproduced in each frame, positioned as it appears in the application at that viewport; surrounding application chrome is documented separately.

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `cadf1b11-0513-80dd-8009-2a940251d002` | `app.component.sidebar-desktop` | Desktop viewport with the expanded sidebar: "Main items" header, active Dashboard item, divider, "Settings" header, and the Bank Accounts, Wallets, and Expense Taxonomy items with icons. |
| `cadf1b11-0513-80dd-8009-2a94026f460c` | `app.component.sidebar-tablet` | Tablet viewport with the sidebar collapsed to an icon-only rail showing the active Dashboard icon, divider, and the remaining navigation icons without labels. |
| `cadf1b11-0513-80dd-8009-2a940277e3ef` | `app.component.sidebar-mobile` | Mobile viewport with the sidebar shown as an overlay drawer over a dimmed backdrop, containing both section headers, the divider, and the navigation items with labels and the active Dashboard highlight. |
