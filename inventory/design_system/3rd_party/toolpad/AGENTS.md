# Toolpad Components — Penpot Source

Component documents here reference the "Toolpad" Penpot file.

- Page: `Dashboard Layout` (`f58314f6-2d68-802a-8009-25471b6eac24`)

## Usage

Each component document's `Penpot Reference` section contains the `Page ID` bullet followed by a table mapping variants and states to board IDs per viewport. Both Toolpad component documents share the Dashboard Layout page (`f58314f6-2d68-802a-8009-25471b6eac24`) and its three boards (`dashboardLayout-desktop`, `dashboardLayout-tablet`, `dashboardLayout-mobile`).

Toolpad reference boards are exported as PNGs into the shared directory-level `penpot-exports/` subdirectory, named `<board-id>.penpot.png` using the board ID, not the board name. Board ID cells link the PNG using the format shown in the `Penpot Reference` section of [`templates/component.md`](../../../templates/component.md), for example `[<board-id>](penpot-exports/<board-id>.penpot.png)`. Both component documents link these shared PNGs because the Page Container is only depicted within the Dashboard Layout boards.
