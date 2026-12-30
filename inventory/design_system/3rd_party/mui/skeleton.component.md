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
| Rounded Skeleton Row | Rounded rectangular placeholder sized to occupy a list row. |

## States

| State | Reached When | Description |
|---|---|---|
| Loading | List content is loading. | Shows rounded skeleton rows in place of list rows. |

## Penpot Reference

- File ID: missing
- Page ID: missing

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Rounded Skeleton Row | Loading | — | — | — |

## Behavior

- Used only in rounded form for list loading placeholders.
- Application loading behavior is described in [`app.component.loading-skeletons`](../../application/components/loading-skeletons.component.md#loading-skeletons): five rows before the initial list response and one row per item on the current page while a page loads.
