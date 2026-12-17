# Penpot design conventions

Naming and organisation rules for Penpot projects, pages, components and screens.
These conventions keep Penpot designs synchronised with the React + MUI implementation
and with the `manifest.json` registry in this repository.

## Penpot project organisation

- **One Penpot project per application.** Name it `Budget — <component-area>` where
  `<component-area>` is the application domain (for example `Budget — Expense Taxonomy`,
  `Budget — Wallets`, `Budget — Bank Accounts`, `Budget — Shell`).
- **One page per screen.** Page names must match the `id` of a registered screen in
  `manifest.json`, for example `expense-taxonomy`, `wallets-list`, `bank-account-settings`.
- **Frames use the screen's viewports.** Each screen page contains one frame per declared
  viewport: `desktop` (1440×900), `tablet` (834×1112), `mobile` (390×844). Frame names:
  `<screen-id>-<viewport>`, for example `expense-taxonomy-desktop`.
- **Do not nest frames inside frames.** Place all UI content directly on the screen frame
  so exports are clean, frame-only images without browser chrome.

## Reusable components and variants

- Create one Penpot component per MUI component pattern. Component names follow MUI names
  where they exist: `MuiButton`, `MuiTextField`, `MuiPaper`, `MuiDialog`, `MuiDrawer`,
  `MuiAppBar`, `MuiListItem`, `MuiChip`.
- Variants use kebab-case, for example `MuiButton-filled-primary`, `MuiButton-outlined-secondary`,
  `MuiTextField-filled`, `MuiTextField-outlined`.
- Reuse existing components when creating screens. Do not create a one-off variant for a
  screen-local styling tweak; add the variant to the shared component and record it in
  `system/components/inventory.md`.

## Design tokens

Token names mirror MUI theme paths exactly:

| Token group | MUI theme path | Example |
|---|---|---|
| `color.primary.main` | `theme.palette.primary.main` | `#1976d2` |
| `color.background.default` | `theme.palette.background.default` | `#fafafa` |
| `color.text.primary` | `theme.palette.text.primary` | `rgba(0,0,0,0.87)` |
| `spacing.unit` | `theme.spacing(1)` | `8px` |
| `typography.h5` | `theme.typography.h5` | font-size `24px` |
| `radius.card` | `theme.shape.borderRadius` | `4px` |
| `breakpoint.md` | `theme.breakpoints.values.md` | `900px` |

Rules:
- Token values are defined once in `system/tokens/design-tokens.json`.
- Penpot custom properties (CSS variables) should use the same names so design and code
  speak the same language.
- Do not introduce arbitrary colours, spacing or typography in a screen; use a token.
- Adding or renaming a token requires an update to `design-tokens.json` and regeneration
  of `budget-frontend/src/framework/design_tokens/design_tokens.ts` via
  `tools/generate-tokens.mjs`.

## Screens and application routes

Every screen page in Penpot corresponds to a route in
`budget-frontend/src/application/routes.tsx`:

| Screen id | Route | Viewports |
|---|---|---|
| `application-shell` | `/` (shell) | desktop, tablet, mobile |
| `expense-taxonomy` | `/expense-taxonomy` | desktop, tablet, mobile |
| `bank-accounts-list` | `/bank-accounts` | desktop, tablet, mobile |
| `bank-account-settings` | `/bank-accounts/:id` | desktop, tablet, mobile |
| `bank-account-record` | `/bank-accounts/record` | desktop, tablet, mobile |
| `wallets-list` | `/wallets` | desktop, tablet, mobile |
| `wallet-settings` | `/wallets/:id` | desktop, tablet, mobile |
| `wallet-record` | `/wallets/record` | desktop, tablet, mobile |

A screen is **registered** only when it appears in `manifest.json` with a route and a
list of E2E test files.

## Design documentation

Each `screens/<screen-id>/screen.md` must document:

- Intent / purpose of the screen.
- Route and viewports.
- Component inventory used on the screen.
- All interaction states (default, hover, focus, active, disabled, loading, empty, error).
- Responsive behaviour per viewport.
- Accessibility notes (roles, labels, keyboard flow).

## Approved design changes

1. Designer proposes a change in Penpot.
2. Exports go to `exports/proposed/<screen-id>/<viewport>.png`.
3. A pull request is opened with the proposed exports, any token changes, and an updated
   `manifest.json` only when the design moves to `APPROVED`.
4. Reviewers approve the PR; the design state in `manifest.json` flips to `APPROVED`.
5. Only then are exports moved to `exports/approved/`.

AI agents never promote a design to `APPROVED` and never edit `exports/approved/` without
a human-approved PR.
