# Divider

- ID: `mui.component.divider`
- Source: MUI
- Purpose: Horizontal separator between rows and between sections of settings and taxonomy editors.

## Structure

| Element | Description |
|---|---|
| List row divider | Horizontal line between consecutive account rows and consecutive wallet rows. |
| Section divider | Horizontal line separating settings or editor sections. |

## Variants

| Variant | Description |
|---|---|
| Horizontal | Horizontal divider line. |
| Vertical | Vertical divider line. |


## States

| State | Reached When | Description |
|---|---|---|
| default | The component is displayed. | The standard presentation. |


## Penpot Reference

- Page ID: `16fb1faa-d2c6-4e31-8564-3dd34979b4c8`

### <Divider> | Horizontal

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Horizontal | default | [0f29517f-a5f7-4f92-89a9-65fb2fbee660](penpot-exports/0f29517f-a5f7-4f92-89a9-65fb2fbee660.penpot.png) | [0f29517f-a5f7-4f92-89a9-65fb2fbee660](penpot-exports/0f29517f-a5f7-4f92-89a9-65fb2fbee660.penpot.png) | [0f29517f-a5f7-4f92-89a9-65fb2fbee660](penpot-exports/0f29517f-a5f7-4f92-89a9-65fb2fbee660.penpot.png) |

### <Divider> | Vertical

| Variant | State | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Vertical | default | [637d25e8-8a86-4ba5-901c-8c35911f731d](penpot-exports/637d25e8-8a86-4ba5-901c-8c35911f731d.penpot.png) | [637d25e8-8a86-4ba5-901c-8c35911f731d](penpot-exports/637d25e8-8a86-4ba5-901c-8c35911f731d.penpot.png) | [637d25e8-8a86-4ba5-901c-8c35911f731d](penpot-exports/637d25e8-8a86-4ba5-901c-8c35911f731d.penpot.png) |


## Behavior

- In account and wallet lists, no divider is shown before the first row; each following row has a divider above it.
- In account settings, a divider separates the Currency card from the Timeline card.
- In the taxonomy group and category editors, a divider appears below the "Danger Zone" heading.
- Only horizontal dividers are used.
