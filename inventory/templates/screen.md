# Screen Name

- ID: `app.screen.area.feature`
- Purpose: Brief description.
- Layout: [`layout.name`](<path of layout document>)

## States

A state is a condition the screen is in at a given moment, such as Default, Empty, Loading, Error, or Validation Error. States are driven by interaction, data, validation, or viewport.

Describe each declared state: how it is reached, visible copy, controls, and regions. Do not include visual measurements.

| State | Reached When | Visible Content and Copy | Controls and Regions |
|---|---|---|---|
| **Default** | ... | ... | ... |
| **Empty** | ... | ... | ... |
| **Loading** | ... | ... | ... |
| **Error** | ... | ... | ... |

## Penpot Reference

- Page ID: `<page-id>`

| State | Desktop | Tablet | Mobile |
|---|---|---|---|
| Default | [<board-id>](<path of penpot export>) | [<board-id>](<path of penpot export>) | [<board-id>](<path of penpot export>) |
| `<state>` | [<board-id>](<path of penpot export>) | [<board-id>](<path of penpot export>) | [<board-id>](<path of penpot export>) |

Penpot export files are named after the board ID: `<board-id>.penpot.png`.

## Screenshots

| State | Desktop | Tablet | Mobile |
|---|---|---|---|
| **Default** | [Screen name - default desktop](<path of screenshot>) | [Screen name - default tablet](<path of screenshot>) | [Screen name - default mobile](<path of screenshot>) |
| **<State>** | ... | ... | ... |

## Components

- [`component.id`](<path of component document>)

## Interactions

- Action: [`app.flow.id`](<path of flow document>)
