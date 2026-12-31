# Dashboard Layout

- ID: `toolpad.component.dashboard-layout`
- Source: Toolpad
- Purpose: Application layout frame providing the top bar, responsive navigation sidebar, and content region.

## Structure

| Element | Description |
|---|---|
| Top app bar | Navigation toggle, application branding, and theme mode toggle |
| Navigation sidebar | Primary navigation grouped into sections |
| Content region | Area where the active screen is rendered |

## Variants

| Variant | Description |
|---|---|
| Default | Application layout frame with a top app bar, responsive navigation sidebar, and content region. |

## States

| State | Reached When | Description |
|---|---|---|
| Expanded | Desktop viewport. | Sidebar is expanded alongside the content, showing grouped navigation sections and the active item. |
| Collapsed | Tablet viewport. | Sidebar is a collapsed icon-only rail. |
| Overlay | Mobile viewport when opened from the app bar toggle. | Navigation is shown as an overlay. |

## Penpot Reference

- Page ID: `f58314f6-2d68-802a-8009-25471b6eac24`

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Expanded | [66d1fee0-31ae-80b4-8009-254e10e32795](penpot-exports/66d1fee0-31ae-80b4-8009-254e10e32795.penpot.png) | — | — |
| Default | Collapsed | — | [e98df511-0f51-802f-8009-256a11e8cfa4](penpot-exports/e98df511-0f51-802f-8009-256a11e8cfa4.penpot.png) | — |
| Default | Overlay | — | — | [e98df511-0f51-802f-8009-256a13a1a46e](penpot-exports/e98df511-0f51-802f-8009-256a13a1a46e.penpot.png) |

Each state maps to the board for its viewport: the desktop board shows the expanded sidebar, the tablet board the collapsed icon-only rail, and the mobile board the layout without a persistent sidebar. The mobile board shows the navigation overlay closed; the overlay is opened from the app bar toggle.

## Behavior

- Provides the persistent application chrome shared across every screen.
- The navigation sidebar adapts by viewport: expanded on desktop, icon-only rail on tablet, and an overlay opened from the app bar toggle on mobile.
- Supports grouped navigation sections with section headers and a divider.
- Reflects the active navigation item for the current functional area.
