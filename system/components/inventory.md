# Component inventory

Mapping of Penpot components to MUI components used in the Budget application.
Keep this file in sync with `system/tokens/design-tokens.json` and `manifest.json`.

## Convention

Penpot component names mirror MUI names where they exist (`MuiButton`, `MuiTextField`,
`MuiPaper`, …). Variants use kebab-case (`MuiButton-filled-primary`).

## Inventory

| Penpot component | Variant | MUI component | MUI variant / prop | Tokens used | Screen |
|---|---|---|---|---|---|
| `MuiButton` | filled-primary | `Button` | `color="primary" variant="contained"` | color.primary.main, typography.button, radius.button, spacing.unit | all |
| `MuiButton` | outlined-secondary | `Button` | `color="secondary" variant="outlined"` | color.primary.dark, radius.button | all |
| `MuiTextField` | filled | `TextField` | `variant="filled"` | color.background.paper, color.text.primary, radius.card | forms |
| `MuiTextField` | outlined | `TextField` | `variant="outlined"` | border.color, radius.card | forms |
| `MuiPaper` | card | `Paper` | `elevation={2}` | color.background.paper, radius.card | all |
| `MuiAppBar` | default | `AppBar` | `color="primary"` | color.primary.main, color.text.primary | application-shell |
| `MuiDrawer` | permanent/temporary | `Drawer` | — | color.background.paper | application-shell |
| `MuiListItem` | default | `ListItem` | — | spacing.unit | expense-taxonomy, bank-accounts-list, wallets-list |
| `MuiChip` | default | `Chip` | `size="small"` | typography.caption, radius.card | expense-taxonomy |
| `MuiDialog` | default | `Dialog` | — | color.background.paper, radius.card | forms, settings |
| `MuiTypography` | h5 | `Typography` | `variant="h5"` | typography.h5 | page headings |
| `MuiTypography` | subtitle1 | `Typography` | `variant="subtitle1"` | typography.subtitle1 | section headings |
| `MuiTypography` | body1 | `Typography` | `variant="body1"` | typography.body1 | body text |
| `MuiTypography` | caption | `Typography` | `variant="caption"` | typography.caption | helper text |

## Rules

- Do not create a one-off variant for a screen-local styling tweak. Add the variant to the
  shared component and record it here.
- Every component must reuse tokens from `system/tokens/design-tokens.json`; no arbitrary
  hex colours or px values on a component.
- When a MUI component is added to the frontend, add its mapping here before using it in a
  screen design.
