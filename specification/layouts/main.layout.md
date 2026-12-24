# Main Layout

- ID: `layout.main`
- Status: Example template; replace with approved Penpot measurements.

## Penpot Reference

- File:
- Page:
- Frame:
- Frame ID:

## Structure

The authenticated application shell comprising:
- **App bar**: fixed top, contains title ("Budget"), navigation toggle, and user actions.
- **Sidebar**: navigation drawer (permanent on desktop/tablet, temporary on mobile).
- **Content outlet**: renders the active feature screen below the app bar and beside the sidebar.

## Dimensions

| Region | Property | Value |
|---|---|---:|
| App bar | Height | Not captured |
| Sidebar (desktop) | Width | Not captured |
| Sidebar (tablet collapsed) | Width | Not captured |
| Content | Padding | Not captured |

## Responsive Behavior

| Viewport | Sidebar | App bar |
|---|---|---|
| Desktop (1440×900) | Permanent, expanded | Fixed top |
| Tablet (834×1112) | Permanent, collapsed to icons | Fixed top |
| Mobile (390×844) | Temporary overlay | Fixed top, hamburger toggle |

## Components

- [`app.component.sidebar`](../../inventory/components/application/sidebar.component.md#app-sidebar)
- [`app.component.appBar`](../../inventory/components/application/app-bar.component.md#app-appbar)
