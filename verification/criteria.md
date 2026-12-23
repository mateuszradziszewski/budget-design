# Verification Criteria

All criteria are global. Do not introduce per-screen or per-element tolerance overrides.

## Geometry

| Property | Acceptance criterion |
|---|---:|
| X position | ±2 CSS px |
| Y position | ±2 CSS px |
| Width | ±2 CSS px |
| Height | ±2 CSS px |
| Spacing, padding, margins, and gaps | ±2 CSS px |

Compare equivalent coordinate systems and normalize to CSS pixels.

## Styling

| Property | Acceptance criterion |
|---|---|
| Colors | Exact normalized value |
| Font family | Exact |
| Font weight | Exact |
| Font size | Exact |
| Line height | Exact |
| Border radius | Exact |
| Border width | Exact |
| Shadows | Dedicated normalized CSS comparison |

Missing or unsupported properties must be reported as unverifiable, not silently passed.

## Screenshot Comparison

- Less than 1% differing pixels is acceptable.
- 1% or more is a failure.
- Compare at matching viewport dimensions and consistent browser/device scale settings.
- Explicitly configured dynamic regions may be masked.
- Distinguish per-pixel color sensitivity from the overall differing-pixel ratio.

## Responsive Verification

Verify all viewport sizes and responsive states represented in the approved design. Do not invent generic viewport dimensions where the design defines them.
