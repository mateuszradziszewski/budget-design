# Screen Name

- ID: `app.screen.area.feature`
- Purpose: Brief description.
- Layout: [`layout.name`](../../layouts/name.layout.md#layout-name)
- States: Default, Empty, Loading, Error

## States

Describe each declared state: how it is reached, visible copy, controls, and regions. Do not include visual measurements.

| State | Reached When | Visible Content and Copy | Controls and Regions |
|---|---|---|---|
| **Default** | ... | ... | ... |
| **Empty** | ... | ... | ... |
| **Loading** | ... | ... | ... |
| **Error** | ... | ... | ... |

## Components

- [`component.id`](../../../3rd_party/mui/file.component.md#heading)

## Screenshots

Every documented state must be captured at all configured viewport types (desktop, tablet, mobile) and stored beside this screen document. Do not capture only the default state or only a subset of viewport types.

Use:
- `<screen-name>.screenshot-<viewport>.png` for the default state
- `<screen-name>.<state>.screenshot-<viewport>.png` for additional states

Link screenshots with Markdown links; never embed them with `![...](...)`.

| State | Desktop | Tablet | Mobile |
|---|---|---|---|
| **Default** | [Screen name - default desktop](./screen-name.screenshot-desktop.png) | [Screen name - default tablet](./screen-name.screenshot-tablet.png) | [Screen name - default mobile](./screen-name.screenshot-mobile.png) |
| **<State>** | ... | ... | ... |

## Interactions

- Action: [`app.flow.id`](../../flows/path/area-flow.flow.md#heading)
