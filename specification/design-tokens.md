# Design Tokens

## Source

- Design system: Imported MUI design system.
- Token catalogue: [`design-tokens.json`](./design-tokens.json)
- Extraction status: Populated from the Budget application MUI theme configuration.

## Token Categories

- **Color palettes** — primary, background, text, action, divider, error, warning, info, success.
- **Typography** — font family, heading and body scales (h1–h5, subtitle1, body1, body2, button, caption).
- **Spacing** — unit (8px), gutter (16px).
- **Shape, borders, and radii** — border width/color, card/button radius.
- **Elevation** — MUI elevation levels 0–4.
- **Breakpoints** — xs, sm, md, lg, xl.
- **Transitions** — duration and easing values.

The JSON file is the machine-readable catalogue. Avoid duplicating every token value in this document.

## Usage

Token availability does not imply that a token is used by the application or approved for every screen. Screen and component specifications identify the tokens they use.
