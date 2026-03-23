# Feature Specification: Visual Metronome Display

**Feature Branch**: `001-visual-metronome-display`
**Created**: 2026-03-20
**Status**: Draft
**Input**: User description: "visual metronome display - A circular indicator which revolves once per second and changes colour once per revolution."

## Clarifications

### Session 2026-03-20

- Q: What visual form does the circular indicator take? → A: A dot/marker that travels around a circular track (ring).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Circular Revolving Indicator (Priority: P1)

A user opens the metronome application and sees a circular track
(ring) with a dot marker. The dot travels smoothly around the
ring, completing exactly one full revolution per second. This
gives the user a continuous, real-time visual representation of
each passing second.

**Why this priority**: The revolving circular indicator is the
core visual element of this feature. Without it, there is no
visual metronome.

**Independent Test**: Open the application in a browser and
observe the circular indicator. Time several revolutions with
a stopwatch to confirm each revolution takes exactly one second.

**Acceptance Scenarios**:

1. **Given** the application is loaded in a browser, **When** the
   page finishes rendering, **Then** a circular indicator is
   visible and revolving smoothly.
2. **Given** the indicator is revolving, **When** the user times
   10 consecutive revolutions, **Then** the elapsed time is 10
   seconds (±100ms tolerance).
3. **Given** the indicator is revolving, **When** the user
   watches it continuously, **Then** the motion is smooth with
   no visible stuttering or jumping.

---

### User Story 2 - Colour Change Per Revolution (Priority: P2)

Each time the circular indicator completes one full revolution,
it changes colour. The colour change is immediate and clearly
visible, providing the user with an unmistakable visual marker
for each completed second.

**Why this priority**: The colour change is the secondary visual
cue that distinguishes one revolution from the next. It depends
on the revolving indicator (US1) being in place first.

**Independent Test**: Watch the indicator for several revolutions
and confirm the colour changes distinctly at the completion of
each revolution.

**Acceptance Scenarios**:

1. **Given** the indicator is revolving, **When** it completes
   one full revolution, **Then** it changes to a different,
   visually distinct colour.
2. **Given** the indicator has changed colour, **When** it
   completes the next revolution, **Then** it changes to a
   different colour again (not the same as the previous one).
3. **Given** the indicator is revolving across multiple
   revolutions, **When** the user observes it, **Then** the
   colour change is clearly perceptible without ambiguity.

---

### User Story 3 - Cross-Browser Visual Consistency (Priority: P3)

The visual metronome display looks and behaves consistently
across Chrome, Firefox, Safari, and Edge. The revolution timing,
smoothness, and colour changes are identical regardless of which
supported browser the user chooses.

**Why this priority**: Cross-browser compatibility is a
constitutional principle. This story ensures the feature meets
that standard after core functionality is built.

**Independent Test**: Open the application in each of the four
supported browsers side by side. Confirm the indicator appearance,
revolution speed, and colour change behaviour are consistent.

**Acceptance Scenarios**:

1. **Given** the application is opened in Chrome, Firefox, Safari,
   and Edge, **When** the indicator is observed in each browser,
   **Then** the revolution speed is identical (1 second per
   revolution ±100ms).
2. **Given** the application is running in any supported browser,
   **When** the user watches the indicator, **Then** the animation
   is smooth with no browser-specific rendering artefacts.

---

### Edge Cases

- What happens when the browser tab is in the background and then
  brought back to the foreground? The indicator MUST resynchronise
  to the correct timing without a visible glitch.
- What happens when the user's device has a low refresh rate
  display (e.g., 30Hz)? The animation MUST remain smooth within
  the display's capabilities.
- What happens if the browser window is resized while the
  indicator is revolving? The indicator MUST adapt its layout
  without interrupting the animation.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The application MUST display a circular track (ring)
  with a dot marker that revolves around it.
- **FR-002**: The indicator MUST complete exactly one full
  revolution per second (±100ms tolerance).
- **FR-003**: The revolution animation MUST be smooth and
  continuous with no visible stuttering.
- **FR-004**: The indicator MUST change colour upon completing
  each full revolution.
- **FR-005**: Each colour change MUST be to a visually distinct
  colour that differs from the immediately preceding colour.
- **FR-006**: The indicator MUST function identically in Chrome,
  Firefox, Safari, and Edge.
- **FR-007**: The indicator MUST resynchronise gracefully when
  returning from a background tab.
- **FR-008**: The indicator MUST adapt to browser window resizing
  without interrupting the animation.

### Key Entities

- **CircularIndicator**: A circular track (ring) with a dot
  marker that revolves around it. Key attributes: current
  angular position of the dot, current colour of the dot,
  revolution duration (1 second).
- **ColourPalette**: The ordered set of colours the indicator
  cycles through. Key attributes: list of distinct colours,
  current index. No two adjacent colours in the palette are
  the same.

## Assumptions

- The indicator begins revolving automatically when the page
  loads; no explicit start/stop control is required for this
  feature.
- The colour sequence is predefined by the application (not
  user-configurable) and contains at least 3 visually distinct
  colours to avoid immediate repetition.
- "Revolves once per second" means the indicator position
  marker travels 360 degrees in exactly 1 second.
- The circular indicator is a purely visual element with no
  audio component (audio is handled by a separate feature).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The indicator completes 60 revolutions in 60
  seconds (±500ms cumulative drift tolerance).
- **SC-002**: The colour changes exactly once per revolution,
  confirmed over at least 10 consecutive revolutions.
- **SC-003**: The animation runs without visible stutter or
  frame drops on standard consumer hardware in all four
  supported browsers.
- **SC-004**: Users can immediately identify the start of a
  new revolution by the colour change alone, without needing
  to track the indicator's angular position.
