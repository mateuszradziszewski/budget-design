# Dashboard Layout

- ID: `toolpad.component.dashboardLayout`
- Source: Toolpad
- Purpose: Application layout frame providing the top bar, responsive navigation sidebar, and content region.

## Penpot Reference

- Frame: `dashboardLayout-desktop`, `dashboardLayout-tablet`, `dashboardLayout-mobile` (on "Page 1" of "Toolpad" file)
- Status: Draft — reverse-engineered from implementation screenshots
- Export: `budget-design/exports/proposed/toolpad.component.dashboardLayout/dashboardLayout-{desktop,tablet,mobile}.png`
## Structure

| Element | Description |
|---|---|
| Top app bar | Navigation toggle, application branding, and theme mode toggle |
| Navigation sidebar | Primary navigation grouped into sections |
| Content region | Area where the active screen is rendered |

## Behavior

- Provides the persistent application chrome shared across every screen.
- The navigation sidebar adapts by viewport: expanded on desktop, icon-only rail on tablet, and an overlay opened from the app bar toggle on mobile.
- Supports grouped navigation sections with section headers and a divider.
- Reflects the active navigation item for the current functional area.

## Implementation

- Source: `@toolpad/core/DashboardLayout`
- Used in: `budget-frontend/src/application/application_shell/layout.tsx`
