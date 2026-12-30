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

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Default | Expanded | — | — | — |
| Default | Collapsed | — | — | — |
| Default | Overlay | — | — | — |

## Behavior

- Provides the persistent application chrome shared across every screen.
- The navigation sidebar adapts by viewport: expanded on desktop, icon-only rail on tablet, and an overlay opened from the app bar toggle on mobile.
- Supports grouped navigation sections with section headers and a divider.
- Reflects the active navigation item for the current functional area.
