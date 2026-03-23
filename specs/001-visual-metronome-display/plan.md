# Implementation Plan: Visual Metronome Display

**Branch**: `001-visual-metronome-display` | **Date**: 2026-03-20 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-visual-metronome-display/spec.md`

## Summary

Build a visual metronome display consisting of a circular track
(ring) with a dot marker that revolves around it once per second.
The dot changes colour at the completion of each revolution. The
implementation uses HTML Canvas for rendering and
requestAnimationFrame for smooth, timing-accurate animation.
The feature is a static web application built with vanilla
TypeScript, bundled for browser delivery via Node.js tooling.

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 22
**Primary Dependencies**: None (vanilla TypeScript, HTML Canvas API)
**Storage**: N/A
**Testing**: Playwright (automated user-interaction tests with video recording per constitution)
**Target Platform**: Modern browsers — Chrome, Firefox, Safari, Edge
**Project Type**: Web application (static single-page)
**Performance Goals**: 60fps animation, 1-second revolution accuracy ±100ms
**Constraints**: No external runtime dependencies; must work offline once loaded
**Scale/Scope**: Single-page application, 1 screen, 1 interactive element

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Status |
|-----------|------|--------|
| I. Cross-Browser Compatibility | Feature MUST work in Chrome, Firefox, Safari, Edge. No browser-specific APIs without fallback. | ✅ PASS — Canvas API and requestAnimationFrame are supported in all target browsers. |
| II. Descriptive Naming | All names MUST be self-documenting. Comments only for "why". | ✅ PASS — Will be enforced during implementation. |
| III. User-Interaction Testing | Testing via automated browser tests (Playwright). Video evidence required. | ✅ PASS — Playwright configured with video recording. |

## Project Structure

### Documentation (this feature)

```text
specs/001-visual-metronome-display/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── index.html           # Entry point HTML with canvas element
├── main.ts              # Application bootstrap
├── metronomeRenderer.ts # Canvas rendering logic for ring + dot
├── revolutionTimer.ts   # Timing logic for 1-second revolutions
├── colourSequence.ts    # Colour cycling logic
└── ringGeometry.ts      # Ring dimension calculator from canvas size

tests/
└── e2e/
    ├── revolvingIndicator.spec.ts      # US1: canvas + dot animation
    ├── colourChange.spec.ts            # US2: colour change per revolution
    └── crossBrowserConsistency.spec.ts # US3: multi-browser validation
```

**Structure Decision**: Single project with flat `src/` directory.
No backend, no build-time framework. TypeScript compiled and
bundled for static serving. Playwright tests in `tests/e2e/`.

## Complexity Tracking

> No Constitution Check violations. No entries required.
