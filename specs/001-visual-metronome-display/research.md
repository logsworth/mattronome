# Research: Visual Metronome Display

**Date**: 2026-03-20
**Feature**: 001-visual-metronome-display

## Rendering Approach

**Decision**: HTML Canvas API (2D context)

**Rationale**: Canvas provides pixel-level control for drawing
a circular track and animating a dot marker. It is supported in
all target browsers (Chrome, Firefox, Safari, Edge) without
polyfills. SVG was considered but Canvas offers more predictable
frame-by-frame animation performance for continuous motion.

**Alternatives considered**:
- SVG with CSS animations — simpler for static shapes but less
  control over per-frame timing synchronisation.
- CSS-only animation (transform: rotate) — limited ability to
  change colour at precise revolution boundaries.
- WebGL — overkill for a 2D circle and dot.

## Animation Timing

**Decision**: `requestAnimationFrame` with elapsed-time
calculation (not frame counting)

**Rationale**: `requestAnimationFrame` synchronises with the
browser's display refresh rate, producing the smoothest possible
animation. Using elapsed time (via `performance.now()`) rather
than frame counting ensures the dot position is always correct
regardless of frame rate variations or dropped frames. This also
handles background tab recovery: when the tab returns to the
foreground, the elapsed time naturally resynchronises the dot
position.

**Alternatives considered**:
- `setInterval` / `setTimeout` — not synchronised with display
  refresh; can drift and stutter.
- CSS `animation` with `animation-duration: 1s` — cannot
  programmatically detect revolution completion for colour
  change timing.
- Web Animations API — adds abstraction without benefit for
  this use case.

## Colour Cycling

**Decision**: Predefined array of at least 6 visually distinct
colours. The dot cycles through them sequentially, advancing
the index on each revolution completion.

**Rationale**: A fixed palette ensures consistent, accessible
colour contrast. Six colours provides enough variety that the
user does not see rapid repetition. Sequential cycling is
predictable and easy to verify in tests.

**Alternatives considered**:
- Random colour generation — risk of low-contrast or
  indistinguishable adjacent colours.
- Two-colour toggle — minimal visual distinction between
  revolutions.

## TypeScript Bundling

**Decision**: Use a lightweight bundler (esbuild or Vite) to
compile TypeScript and produce a static bundle served from
`index.html`.

**Rationale**: The project uses Node.js 22 (from flake.nix).
A minimal bundler keeps the build fast and dependency-light.
Vite is preferred for its dev server with hot reload, but
esbuild is acceptable if Vite is not desired.

**Alternatives considered**:
- Webpack — heavier configuration overhead for a single-page
  app with no framework.
- tsc + manual script tags — no module bundling, complicates
  imports.

## Testing Framework

**Decision**: Playwright with video recording enabled

**Rationale**: Constitution Principle III mandates automated
user-interaction tests with video evidence. Playwright supports
all four target browsers (Chromium, Firefox, WebKit/Safari) and
has built-in video recording per test. This satisfies both the
cross-browser testing requirement (Principle I) and the video
evidence requirement (Principle III).

**Alternatives considered**:
- Cypress — does not natively support Safari/WebKit.
- Selenium — heavier setup, less ergonomic video recording.

## Background Tab Handling

**Decision**: On each animation frame, calculate the dot's
angular position from elapsed time modulo 1000ms. This
inherently handles background tabs because the position is
always derived from the current timestamp, not accumulated
frame deltas.

**Rationale**: Browsers throttle or pause `requestAnimationFrame`
in background tabs. When the tab returns, the next frame
callback receives the current `performance.now()` value, and
the modulo calculation places the dot at the correct position
immediately — no explicit resynchronisation logic needed.

## Responsive Layout

**Decision**: Size the canvas element relative to its container
using CSS, and redraw on `resize` events. The ring radius and
dot size scale proportionally.

**Rationale**: This ensures the indicator adapts to window
resizing without interrupting the animation loop. The canvas
resolution is updated to match the new dimensions, preventing
blurriness.

