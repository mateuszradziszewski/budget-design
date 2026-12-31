# MUI Components — Penpot Source

Component documents live in dedicated per-component subdirectories: `mui/<component>/<component>.component.md`. They reference the "Budget Material UI Components" Penpot file.

There is no dedicated List Item page: the List page contains the `List` and `List: examples` frames, which include list item presentations.

## Usage

Each component document's `Penpot Reference` section contains the `Page ID` bullet followed by a table mapping each state or variant to its Board ID. These IDs point to exact component instances in the "Budget Material UI Components" Penpot file that can be copied and pasted into a new screen design.

Every board referenced in a component document's `Penpot Reference` table is exported as a PNG from the "Budget Material UI Components" Penpot file and stored in the owning component document's `penpot-exports/` subdirectory, named `<board-id>.penpot.png` using the board ID, not the board name. Board ID cells link the PNG using the format shown in the `Penpot Reference` section of [`templates/component.md`](../../../templates/component.md), for example `[<board-id>](penpot-exports/<board-id>.penpot.png)`. The owning document is the only file that links the PNG.

When a component's inventory spans multiple Penpot components on the same page (for example Charts, Data Grid, or Date/Time), each Penpot component gets a sub-heading with its own board table under a single Page ID.
