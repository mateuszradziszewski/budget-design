# Sidebar

- ID: `app.component.sidebar`
- Source: Custom
- Purpose: Primary navigation sidebar listing the Main items and Settings sections.

## Structure

| Element | Description |
|---|---|
| Section headers | "Main items" and "Settings" |
| Divider | Separates the Main items section from Settings |
| Navigation items | Dashboard, Bank Accounts, Wallets, Expense Taxonomy, each with an icon |
| Active indicator | Highlights the current navigation target |

## Variants

| Variant | Description |
|---|---|
| Default | Standard navigation sidebar displaying the configured navigation sections. |

## States

| State | Reached When | Description |
|---|---|---|
| Expanded | Desktop viewport when the navigation is expanded. | Full-width sidebar shown alongside the content with the "Main items" and "Settings" section headers, the divider between them, the navigation items with their icons, and the active-item highlight. |
| Collapsed | Tablet viewport when the navigation is collapsed. | Icon-only navigation rail; the app bar navigation toggle is available. |
| Overlay | Mobile viewport when the app bar navigation toggle opens the navigation. | Navigation drawer opened over a dimmed backdrop. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Expanded | — | — | — |
| Default | Collapsed | — | — | — |
| Default | Overlay | — | — | — |

## Components

- [`toolpad.component.dashboard-layout`](../../design_system/3rd_party/toolpad/dashboard-layout.component.md#dashboard-layout)
- [`mui.component.drawer`](../../design_system/3rd_party/mui/drawer.component.md#drawer)

## Behavior

- Rendered by the application layout from the configured navigation sections.
- Desktop: shown expanded alongside the content.
- Tablet: shown as a collapsed icon-only rail; the app bar navigation toggle is available.
- Mobile: hidden by default; the app bar navigation toggle opens the navigation as an overlay.
- The active item follows the current functional area, including nested detail screens such as an account or wallet settings screen.
