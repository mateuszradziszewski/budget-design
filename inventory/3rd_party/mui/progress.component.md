# Progress

- ID: `mui.component.progress`
- Source: MUI
- Purpose: Loading spinner for screens, panels, and list rows that are waiting for data.

## Penpot Reference

Penpot reference file: [penpot.mui.progress](../../../penpot/budget-material-ui-components/progress.penpot.md#progress)

## Structure

| Element | Description |
|---|---|
| Screen loading spinner | Circular progress indicator shown beside the loading message in account and wallet settings. |
| Panel loading spinner | Smaller circular progress indicator shown beside "Loading taxonomy..." while the hierarchy loads. |
| List row spinner | Small circular progress indicator shown inside a row's avatar while that row is loading. |

## Behavior

- Circular progress indicators are shown until the corresponding read data is available.
- Account settings shows the spinner with "Loading bank account..."; wallet settings shows it with "Loading wallet..."; the hierarchy panel shows it with "Loading taxonomy...".
- A loading list row replaces the account or wallet icon in its avatar with a spinner and disables opening that row.
- Related components: [`mui.component.avatar`](./avatar.component.md#avatar).
