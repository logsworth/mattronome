# Quickstart: Visual Metronome Display

**Date**: 2026-03-20
**Feature**: 001-visual-metronome-display

## Prerequisites

- Node.js 22 (provided via `nix develop`)
- A modern browser (Chrome, Firefox, Safari, or Edge)

## Setup

```bash
# Enter the Nix dev shell (installs Node.js 22 and runs npm ci)
nix develop

# Start the development server
npm run dev
```

## Verify

1. Open the URL printed by the dev server (typically
   `http://localhost:5173`) in your browser.
2. You MUST see a circular ring with a dot marker revolving
   around it.
3. The dot MUST complete one full revolution per second.
4. The dot MUST change colour at the end of each revolution.

## Run Tests

```bash
# Run Playwright e2e tests with video recording
npx playwright test

# View test report (includes video evidence)
npx playwright show-report
```

## Validate Cross-Browser

```bash
# Run tests across all configured browsers
npx playwright test --project=chromium --project=firefox --project=webkit
```

## Troubleshooting

- **Animation stutters**: Ensure no other CPU-intensive
  processes are running. Check that hardware acceleration is
  enabled in the browser.
- **Dot not visible**: Verify the browser window is large
  enough for the canvas to render (minimum ~200×200 pixels).
- **Tests fail with no video**: Ensure Playwright is configured
  with `video: 'on'` in `playwright.config.ts`.

