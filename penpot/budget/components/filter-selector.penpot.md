# Filter Selector

- ID: `penpot.budget.filter-selector`
- File: Budget
- File ID: `abd6e11f-0a53-80b6-8009-1c2fe899ccb5`
- Penpot Page: Components/Filter Selector
- Page ID: `cadf1b11-0513-80dd-8009-2a954b098788`

## Overview

The Filter Selector page contains the reconstructed baseline for the Budget application's Filter Selector component ([`app.component.filter-selector`](../../../inventory/application/components/filter-selector.component.md#filter-selector)). It reproduces the filter bar in its default state as observed on the accounts and wallets list screens: the full-width outlined bar with a leading search icon and the primary "Add filter" chip. No filters are applied, so no applied filter chip or "Clear all" chip is shown, and the step-by-step filter builder is closed. The builder stages and the applied-filter and clear-all chip variants are not reproduced because the page carries one viewport-variant frame per viewport.

Status: Reconstructed baseline of the implemented application; pending review.

## Frames

| Frame ID | Name | Description |
|---|---|---|
| `cadf1b11-0513-80dd-8009-2a954b23d8e4` | `app.component.filter-selector-desktop` | Desktop viewport with the full-width filter bar, search icon, and Add filter chip. |
| `cadf1b11-0513-80dd-8009-2a954b2b0c31` | `app.component.filter-selector-tablet` | Tablet viewport with the filter bar, search icon, and Add filter chip at the narrower content width. |
| `cadf1b11-0513-80dd-8009-2a954b3177f9` | `app.component.filter-selector-mobile` | Mobile viewport with the filter bar, search icon, and Add filter chip at the narrow viewport. |
