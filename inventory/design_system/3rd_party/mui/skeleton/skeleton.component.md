# Skeleton

- ID: `mui.component.skeleton`
- Source: MUI
- Purpose: Placeholder shape shown while list content is loading.

## Structure

| Element | Description |
|---|---|
| Rounded skeleton row | Rounded rectangular placeholder sized to occupy a list row. |

## Variants

| Variant | Description |
|---|---|
| default | The only variant of this component. |


## States

| State | Reached When | Description |
|---|---|---|
| default | The component is displayed. | The standard presentation. |


## Penpot Reference

- Page ID: `0b558339-0416-4a6a-9965-f499b4653ffa`

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| default | default | [213a3649-143b-4dfe-bb3d-313feaf1d5b7](penpot-exports/213a3649-143b-4dfe-bb3d-313feaf1d5b7.penpot.png) | [213a3649-143b-4dfe-bb3d-313feaf1d5b7](penpot-exports/213a3649-143b-4dfe-bb3d-313feaf1d5b7.penpot.png) | [213a3649-143b-4dfe-bb3d-313feaf1d5b7](penpot-exports/213a3649-143b-4dfe-bb3d-313feaf1d5b7.penpot.png) |
| default | default | [deb713c3-6a4e-414b-ab44-9e98a946a64d](penpot-exports/deb713c3-6a4e-414b-ab44-9e98a946a64d.penpot.png) | [deb713c3-6a4e-414b-ab44-9e98a946a64d](penpot-exports/deb713c3-6a4e-414b-ab44-9e98a946a64d.penpot.png) | [deb713c3-6a4e-414b-ab44-9e98a946a64d](penpot-exports/deb713c3-6a4e-414b-ab44-9e98a946a64d.penpot.png) |
| default | default | [7e2d46a7-9fda-4435-ace4-3ad003007cbb](penpot-exports/7e2d46a7-9fda-4435-ace4-3ad003007cbb.penpot.png) | [7e2d46a7-9fda-4435-ace4-3ad003007cbb](penpot-exports/7e2d46a7-9fda-4435-ace4-3ad003007cbb.penpot.png) | [7e2d46a7-9fda-4435-ace4-3ad003007cbb](penpot-exports/7e2d46a7-9fda-4435-ace4-3ad003007cbb.penpot.png) |

## Behavior

- Used only in rounded form for list loading placeholders.
- Application loading behavior is described in [`app.component.loading-skeletons`](../../../custom/loading-skeletons.component.md#loading-skeletons): five rows before the initial list response and one row per item on the current page while a page loads.
