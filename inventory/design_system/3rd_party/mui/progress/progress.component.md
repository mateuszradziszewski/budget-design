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
| default | Circular progress indicator; the only variant of this component. |


## States

| State | Reached When | Description |
|---|---|---|
| default | The component is displayed. | The standard presentation. |


## Penpot Reference

- Page ID: `aaaa38cc-a89d-4037-ac51-90623ac54b41`

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| default | default | [db4d1e36-cfe7-4d1d-8de7-06b5f75eabee](penpot-exports/db4d1e36-cfe7-4d1d-8de7-06b5f75eabee.penpot.png) | [db4d1e36-cfe7-4d1d-8de7-06b5f75eabee](penpot-exports/db4d1e36-cfe7-4d1d-8de7-06b5f75eabee.penpot.png) | [db4d1e36-cfe7-4d1d-8de7-06b5f75eabee](penpot-exports/db4d1e36-cfe7-4d1d-8de7-06b5f75eabee.penpot.png) |
| default | default | [e12a5566-5666-417b-bf3f-4bdcddb71377](penpot-exports/e12a5566-5666-417b-bf3f-4bdcddb71377.penpot.png) | [e12a5566-5666-417b-bf3f-4bdcddb71377](penpot-exports/e12a5566-5666-417b-bf3f-4bdcddb71377.penpot.png) | [e12a5566-5666-417b-bf3f-4bdcddb71377](penpot-exports/e12a5566-5666-417b-bf3f-4bdcddb71377.penpot.png) |
| default | default | [332c0139-4a02-41bf-90a2-c0fc2f34e800](penpot-exports/332c0139-4a02-41bf-90a2-c0fc2f34e800.penpot.png) | [332c0139-4a02-41bf-90a2-c0fc2f34e800](penpot-exports/332c0139-4a02-41bf-90a2-c0fc2f34e800.penpot.png) | [332c0139-4a02-41bf-90a2-c0fc2f34e800](penpot-exports/332c0139-4a02-41bf-90a2-c0fc2f34e800.penpot.png) |
| default | default | [cb4071c5-43f0-4d4c-9b6e-9c3006f61c98](penpot-exports/cb4071c5-43f0-4d4c-9b6e-9c3006f61c98.penpot.png) | [cb4071c5-43f0-4d4c-9b6e-9c3006f61c98](penpot-exports/cb4071c5-43f0-4d4c-9b6e-9c3006f61c98.penpot.png) | [cb4071c5-43f0-4d4c-9b6e-9c3006f61c98](penpot-exports/cb4071c5-43f0-4d4c-9b6e-9c3006f61c98.penpot.png) |
| default | default | [6feeb7bf-6482-46da-9b00-6ca5b98c552b](penpot-exports/6feeb7bf-6482-46da-9b00-6ca5b98c552b.penpot.png) | [6feeb7bf-6482-46da-9b00-6ca5b98c552b](penpot-exports/6feeb7bf-6482-46da-9b00-6ca5b98c552b.penpot.png) | [6feeb7bf-6482-46da-9b00-6ca5b98c552b](penpot-exports/6feeb7bf-6482-46da-9b00-6ca5b98c552b.penpot.png) |
| default | default | [848f1cd7-3838-4491-a554-e74ecbe6f8a5](penpot-exports/848f1cd7-3838-4491-a554-e74ecbe6f8a5.penpot.png) | [848f1cd7-3838-4491-a554-e74ecbe6f8a5](penpot-exports/848f1cd7-3838-4491-a554-e74ecbe6f8a5.penpot.png) | [848f1cd7-3838-4491-a554-e74ecbe6f8a5](penpot-exports/848f1cd7-3838-4491-a554-e74ecbe6f8a5.penpot.png) |

## Behavior

- Circular progress indicators are shown until the corresponding read data is available.
- Account settings shows the spinner with "Loading bank account..."; wallet settings shows it with "Loading wallet..."; the hierarchy panel shows it with "Loading taxonomy...".
- A loading list row replaces the account or wallet icon in its avatar with a spinner and disables opening that row.
- Related components: [`mui.component.avatar`](../avatar/avatar.component.md#avatar).
