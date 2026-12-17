# Screen: Application Shell

**Route:** `/` (shell)  
**Viewports:** desktop, tablet, mobile  
**State:** DRAFT  
**Penpot page:** `application-shell`  
**Penpot frames:** `application-shell-desktop`, `application-shell-tablet`, `application-shell-mobile`  
**E2E tests:** `tests/smoke/application-shell.spec.ts`

## Purpose

Persistent application chrome shared by all screens: top app bar, navigation drawer,
toolbar actions, and the outlet where feature screens render.

## Layout

- **App bar:** fixed top, contains app title ("Budget"), navigation hamburger (mobile) or
  persistent drawer toggle (desktop), user/profile actions on the right.
- **Navigation drawer:** desktop → permanent, width 240px; tablet → permanent or temporary;
  mobile → temporary overlay.
- **Drawer items:** Bank Accounts, Wallets, Expense Taxonomy (+ future: Reports, Settings).
- **Outlet:** renders the active feature screen; full height below app bar.

## Components used

| Area | MUI component | Variant | Tokens |
|---|---|---|---|
| App bar | AppBar | color="primary" | color.primary.main, color.text.primary |
| App bar title | Typography | h6 | typography.subtitle1 |
| Drawer | Drawer | permanent/temporary | color.background.paper |
| Drawer item | ListItem | default | spacing.unit |
| Drawer item icon | Icon | default | color.text.secondary |
| Toolbar | Toolbar | default | spacing.unit |

## Interaction states

- **Drawer open/closed:** slide (mobile) or shrink (desktop/tablet).
- **Hover on nav item:** `color.action.hover` background.
- **Active nav item:** `color.primary.light` background, `color.primary.main` text.
- **Focus:** visible focus ring.

## Responsive behaviour

- **Desktop:** permanent drawer + app bar; outlet full width.
- **Tablet:** permanent narrow drawer or temporary drawer; app bar adapts.
- **Mobile:** temporary drawer overlay; app bar hamburger; outlet full width.

## Accessibility notes

- App bar is a landmark (`role="banner"`).
- Drawer is a landmark (`role="navigation"`), `aria-label="Main navigation"`.
- Hamburger button `aria-label="Open navigation"` / `aria-expanded`.
- Skip-to-content link (visually hidden, focusable).
