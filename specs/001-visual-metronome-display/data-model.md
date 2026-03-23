# Data Model: Visual Metronome Display

**Date**: 2026-03-20
**Feature**: 001-visual-metronome-display

## Entities

### MetronomeState

Represents the runtime state of the visual metronome at any
given animation frame.

| Attribute              | Type     | Description                                      |
|------------------------|----------|--------------------------------------------------|
| currentAngleInRadians  | number   | Angular position of the dot on the ring (0–2π)   |
| currentColourIndex     | number   | Index into the colour palette array               |
| revolutionStartTime    | number   | Timestamp (ms) when the current revolution began |
| isAnimating            | boolean  | Whether the animation loop is active              |

**Derived values** (computed per frame, not stored):
- `elapsedMilliseconds`: `performance.now() - revolutionStartTime`
- `revolutionProgress`: `(elapsedMilliseconds % 1000) / 1000`
  (0.0 = start, 1.0 = complete)
- `currentAngleInRadians`: `revolutionProgress * 2 * Math.PI`

### ColourPalette

A fixed, ordered list of visually distinct colours used for the
dot marker.

| Attribute | Type     | Description                              |
|-----------|----------|------------------------------------------|
| colours   | string[] | Array of colour values (hex or named)    |
| length    | number   | Number of colours in the palette          |

**Constraints**:
- Minimum 3 colours.
- No two adjacent colours (including wrap-around from last to
  first) are the same.
- Colours MUST have sufficient contrast against the ring and
  background for visibility.

**Default palette** (6 colours):
`#FF4136` (red), `#FF851B` (orange), `#FFDC00` (yellow),
`#2ECC40` (green), `#0074D9` (blue), `#B10DC9` (purple)

### RingGeometry

Describes the dimensions of the circular track, derived from
the canvas container size.

| Attribute       | Type   | Description                                |
|-----------------|--------|--------------------------------------------|
| centerX         | number | X coordinate of the ring centre (pixels)   |
| centerY         | number | Y coordinate of the ring centre (pixels)   |
| ringRadius      | number | Radius of the circular track (pixels)      |
| dotRadius       | number | Radius of the dot marker (pixels)          |
| ringStrokeWidth | number | Width of the ring stroke (pixels)          |

**Scaling rules**:
- `ringRadius` = 40% of the smaller canvas dimension.
- `dotRadius` = 8% of `ringRadius`.
- `ringStrokeWidth` = 3% of `ringRadius`.
- All values recalculated on canvas resize.

## State Transitions

```text
Page Load → isAnimating = true, revolutionStartTime = now()
  │
  ├─ Each frame: compute revolutionProgress from elapsed time
  │
  ├─ revolutionProgress crosses 1.0:
  │     → increment currentColourIndex (mod palette.length)
  │     → reset revolutionStartTime to now()
  │
  └─ Canvas resize event:
        → recalculate RingGeometry from new dimensions
        → animation continues uninterrupted
```

## Relationships

- **MetronomeState** references **ColourPalette** via
  `currentColourIndex`.
- **MetronomeState** uses **RingGeometry** to determine where
  to draw the dot on each frame.
- **RingGeometry** is recomputed from the canvas container
  dimensions; it has no persistent state.

