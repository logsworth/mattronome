<!--
Sync Impact Report
===================
Version change: 1.0.0 → 1.1.0
Modified principles:
  - III. User-Interaction Testing: redefined from manual testing
    to automated user-interaction testing with video evidence
Added sections: None
Removed sections: None
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ no updates needed
  - .specify/templates/spec-template.md ✅ no updates needed
  - .specify/templates/tasks-template.md ✅ no updates needed
Follow-up TODOs: None
-->

# Mattronome Constitution

## Core Principles

### I. Cross-Browser Compatibility

The application MUST function correctly across all major browsers,
including Chrome, Firefox, Safari, and Edge. Features MUST NOT rely
on browser-specific APIs unless a standards-compliant fallback is
provided. All UI behavior and layout MUST be verified in each
supported browser before a feature is considered complete.

**Rationale**: Mattronome is a web application intended for broad
use. Restricting browser support limits the user base and creates
fragmentation in behavior.

### II. Descriptive Naming Over Comments

All method, function, variable, and class names MUST be
self-documenting. Names MUST clearly convey purpose, scope, and
behavior so that inline comments are unnecessary for understanding
control flow or intent. Comments SHOULD only be used to explain
*why* something non-obvious is done, never *what* the code does.

**Rationale**: Descriptive names reduce cognitive overhead and
eliminate the maintenance burden of keeping comments in sync with
code. Code that requires comments to be understood is a signal
that it needs to be renamed or restructured.

### III. User-Interaction Testing

Testing MUST primarily be performed through automated
user-interaction tests (e.g., Playwright, Cypress) rather than
unit tests. Tests MUST exercise the application as an end user
would — navigating the browser UI, clicking elements, and
verifying visible outcomes. Unit tests are NOT required and
SHOULD NOT be the primary quality gate.

Every test run MUST produce video recordings of the automated
browser interactions. Test reports MUST include these video
artifacts as evidence of correct behavior. A test report
without accompanying video evidence is considered incomplete.

**Rationale**: Automated user-interaction tests catch visual,
timing, and interaction issues that unit tests cannot, while
remaining repeatable and CI-friendly. Video evidence provides
an auditable record of application behavior and accelerates
debugging when failures occur.

## Code Quality Standards

- Variable and function names MUST use camelCase.
- Names MUST be specific: prefer `calculateBeatInterval` over
  `calc` or `process`.
- Boolean variables MUST read as assertions:
  `isPlaying`, `hasMetronomeStarted`.
- Avoid abbreviations unless universally understood
  (e.g., `url`, `id`).
- CSS class names MUST be descriptive and use kebab-case.
- Browser-specific workarounds MUST be isolated into clearly
  named helper functions (e.g., `applySafariAudioFix`).

## Development Workflow

- Features MUST be tested in Chrome, Firefox, Safari, and Edge
  before being marked complete.
- Pull requests MUST include a brief description of which
  browsers were tested.
- Pull requests MUST attach or link to video evidence from
  automated user-interaction test runs.
- Code reviews MUST verify that naming is self-documenting and
  that unnecessary comments have not been introduced.
- When a cross-browser issue is discovered, it MUST be
  documented as a named helper with a comment explaining the
  browser-specific behavior that necessitates the workaround.

## Governance

This constitution is the authoritative source of development
standards for Mattronome. All code contributions MUST comply
with the principles defined above.

### Amendment Procedure

1. Propose the change with a rationale.
2. Document the amendment in this file.
3. Increment the version according to semantic versioning:
   - **MAJOR**: Principle removed or fundamentally redefined.
   - **MINOR**: New principle or section added, or material
     expansion of existing guidance.
   - **PATCH**: Clarifications, wording fixes, non-semantic
     refinements.
4. Update the Last Amended date.

### Compliance Review

- Every code review MUST verify adherence to these principles.
- Violations MUST be resolved before merge.

**Version**: 1.1.0 | **Ratified**: 2026-03-20 | **Last Amended**: 2026-03-20

