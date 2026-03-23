# Tasks: Visual Metronome Display

**Input**: Design documents from `/specs/001-visual-metronome-display/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md

**Tests**: Included — Constitution Principle III mandates automated user-interaction tests with video evidence.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup

**Purpose**: Project initialization and build tooling

- [x] T001 Initialize TypeScript project with package.json and tsconfig.json at repository root
- [x] T002 Configure Vite as dev server and bundler in vite.config.ts
- [x] T003 [P] Create entry point HTML with full-viewport canvas element in src/index.html
- [x] T004 [P] Configure Playwright with video recording enabled in playwright.config.ts (Chromium, Firefox, WebKit projects)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared modules that ALL user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Create colour palette module with 6 predefined visually distinct colours and sequential cycling logic in src/colourSequence.ts
- [x] T006 [P] Create ring geometry calculator that derives centerX, centerY, ringRadius, dotRadius, and ringStrokeWidth from canvas dimensions in src/ringGeometry.ts

**Checkpoint**: Foundation ready — user story implementation can now begin

---

## Phase 3: User Story 1 — Circular Revolving Indicator (Priority: P1) 🎯 MVP

**Goal**: A dot marker travels smoothly around a circular ring, completing one revolution per second

**Independent Test**: Open the app in a browser, observe the dot revolving around the ring, and time 10 revolutions to confirm they take 10 seconds (±100ms)

### Tests for User Story 1 ⚠️

- [x] T007 [US1] Playwright e2e test: verify canvas element is visible, dot is animating on page load, and 10 revolutions complete within 10 seconds (±500ms) in tests/e2e/revolvingIndicator.spec.ts

### Implementation for User Story 1

- [x] T008 [US1] Implement revolution timer that calculates dot angular position from elapsed time using requestAnimationFrame and performance.now() in src/revolutionTimer.ts
- [x] T009 [US1] Implement canvas renderer that draws the circular ring track and a dot marker at the current angular position in src/metronomeRenderer.ts
- [x] T010 [US1] Create application bootstrap that initialises canvas, ring geometry, revolution timer, and renderer, and starts the animation loop in src/main.ts
- [x] T011 [US1] Add canvas resize handler that recalculates ring geometry and updates canvas resolution on window resize in src/main.ts

**Checkpoint**: Dot revolves around ring at 1 revolution/second. MVP functional.

---

## Phase 4: User Story 2 — Colour Change Per Revolution (Priority: P2)

**Goal**: The dot changes to a visually distinct colour each time it completes a full revolution

**Independent Test**: Watch the indicator for 10+ revolutions and confirm the dot colour changes at each revolution boundary

### Tests for User Story 2 ⚠️

- [x] T012 [US2] Playwright e2e test: verify dot colour changes after a revolution completes in tests/e2e/colourChange.spec.ts

### Implementation for User Story 2

- [x] T013 [US2] Add revolution-completion detection to revolution timer that fires a callback when elapsed time crosses a 1-second boundary in src/revolutionTimer.ts
- [x] T014 [US2] Integrate colour sequence advancement into revolution-completion callback and pass current colour to renderer in src/main.ts
- [x] T015 [US2] Update renderer to draw the dot using the current colour from the colour sequence in src/metronomeRenderer.ts

**Checkpoint**: Dot changes colour each revolution. US1 + US2 both work independently.

---

## Phase 5: User Story 3 — Cross-Browser Visual Consistency (Priority: P3)

**Goal**: The metronome display behaves identically in Chrome, Firefox, Safari, and Edge

**Independent Test**: Run Playwright tests across all three browser projects (Chromium, Firefox, WebKit) and review video evidence for visual consistency

### Tests for User Story 3 ⚠️

- [x] T016 [US3] Playwright e2e test: run revolution timing and colour change assertions across Chromium, Firefox, and WebKit projects in tests/e2e/crossBrowserConsistency.spec.ts

### Implementation for User Story 3

- [x] T017 [US3] Verify and fix any browser-specific rendering differences; isolate workarounds into descriptively named helper functions if needed in src/metronomeRenderer.ts
- [x] T018 [US3] Verify background-tab resynchronisation works correctly in all three browser engines by adding a tab-visibility test scenario in tests/e2e/crossBrowserConsistency.spec.ts

**Checkpoint**: All user stories work consistently across all supported browsers.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final quality pass across all user stories

- [x] T019 [P] Verify all variable, function, and class names are self-documenting per Constitution Principle II across all src/ files
- [x] T020 [P] Run full Playwright test suite across all browser projects and confirm video recordings are generated for every test
- [x] T021 Run quickstart.md validation: follow setup steps from scratch and confirm all instructions work

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Foundational phase completion
- **US2 (Phase 4)**: Depends on US1 (revolution timer must exist before adding colour change detection)
- **US3 (Phase 5)**: Depends on US1 + US2 (cross-browser validation requires full feature)
- **Polish (Phase 6)**: Depends on all user stories being complete

### Within Each User Story

- Tests written before or alongside implementation
- Renderer depends on timer and geometry modules
- Main.ts integration depends on individual modules being complete

### Parallel Opportunities

- T003 + T004: index.html and playwright.config.ts (different files)
- T005 + T006: colourSequence.ts and ringGeometry.ts (independent modules)
- T019 + T020: naming review and full test suite run (independent activities)

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Dot revolves around ring at 1 rev/sec
5. Deploy/demo if ready

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add US1 → Revolving dot → Test independently → MVP!
3. Add US2 → Colour changes → Test independently
4. Add US3 → Cross-browser verified → Test independently
5. Polish → Final quality pass

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Constitution requires video evidence with all Playwright test runs

