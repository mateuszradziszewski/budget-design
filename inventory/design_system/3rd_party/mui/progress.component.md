# Progress

- ID: `mui.component.progress`
- Source: MUI
- Purpose: Loading spinner for screens, panels, and list rows that are waiting for data.

## Structure

| Element | Description |
|---|---|
| Screen loading spinner | Circular progress indicator shown beside the loading message in account and wallet settings. |
| Panel loading spinner | Smaller circular progress indicator shown beside "Loading taxonomy..." while the hierarchy loads. |
| List row spinner | Small circular progress indicator shown inside a row's avatar while that row is loading. |

## Variants

| Variant | Description |
|---|---|
| Screen Loading Spinner | Circular progress indicator shown beside loading messages in account and wallet settings. |
| Panel Loading Spinner | Smaller circular progress indicator shown beside "Loading taxonomy..." in the hierarchy panel. |
| List Row Spinner | Small circular progress indicator shown inside a list row avatar while that row is loading. |

## States

| State | Reached When | Description |
|---|---|---|
| Loading | Corresponding data is being loaded. | Shows the spinner until the data is available. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Screen Loading Spinner | Loading | — | — | — |
| Panel Loading Spinner | Loading | — | — | — |
| List Row Spinner | Loading | — | — | — |

## Behavior

- Circular progress indicators are shown until the corresponding read data is available.
- Account settings shows the spinner with "Loading bank account..."; wallet settings shows it with "Loading wallet..."; the hierarchy panel shows it with "Loading taxonomy...".
- A loading list row replaces the account or wallet icon in its avatar with a spinner and disables opening that row.
- Related components: [`mui.component.avatar`](./avatar.component.md#avatar).
