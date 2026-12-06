---
name: web-qa-suite
description: Exhaustive end-to-end website quality assurance skill covering build integrity, static HTML/SEO checks, broken assets, interactive browser flows, console/network errors, responsive layout, accessibility, reduced-motion, and performance hygiene. Always use this skill before deploying any website, when the user asks to test a site thoroughly or in every way possible, or after major UI/feature changes.
---

# Web QA Suite

Run a structured, multi-layer audit before any deployment so regressions across build, markup, interactivity, responsiveness, accessibility, and performance are caught locally first.

## When to run

Run this full sequence before pushing to production or deploying a site. Do not skip layers; if an earlier layer fails with blockers, fix them and re-run before moving to final deployment.

## Workflow

### Layer 1: Static & Build Integrity

1. Run TypeScript typechecking (`npx tsc --noEmit`) and linting (`npm run lint`).
2. Run a clean production build (`npm run build` or `npx next build --webpack` if Turbopack stalls on Windows).
3. Verify every intended route renders cleanly with zero dynamic-route or Suspense boundary errors.

### Layer 2: Deterministic Asset, Link & Markup Audit

Run the bundled audit script from the workspace root:

```bash
node .agents/skills/web-qa-suite/scripts/audit_site.mjs
```

Confirm the script verifies all of the following with zero failures:
- Every local `/path` asset referenced in `app/` and `components/` exists in `public/`.
- Every prerendered HTML page in `.next/server/app/*.html` contains:
  - `<html lang="...">`
  - non-empty `<title>` and `<meta name="description">`
  - exactly one `<h1>` landmark
  - no unresolved `undefined` / `NaN` / `TODO` / placeholder strings in rendered text
- All external links use `https://` and safe `rel="noopener noreferrer"` when `target="_blank"` is set.

### Layer 3: Live Browser Functional & Console Audit

Test the built app in a real browser (using the `browser` subagent or Chrome DevTools MCP) on both **Desktop (`1440×900`)** and **Mobile (`390×844`)** viewports:

1. Visit every route (`/`, `/projects`, `/about`, `/contact`).
2. Assert zero uncaught console errors, hydration mismatch warnings, or failed local network requests (`4xx`/`5xx`).
3. Exercise every interactive control:
   - Navigation links, mobile drawer open/close, and active route indicators.
   - Theme switcher (Light ↔ Dark) across all sections and canvas/WebGL elements.
   - Command palette (`Ctrl+K` / `Cmd+K`): search filtering, keyboard arrow navigation, `Escape` close.
   - Hero interactive widgets (e.g., Vector Explorer tabs, node selection, `k-NN` readout, `Inspect` drawer trigger).
   - Project category filters, RAG simulator queries, and slide-over case study drawer open/close.
   - Physics sandbox controls (`Burst`, `Zero-G float`, `Reset`, drag interaction).
   - Contact form validation (empty name, invalid email, short message) and valid submission flow.

### Layer 4: Responsive Layout & Accessibility Audit

Check [references/checklist.md](references/checklist.md) and verify:
- Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at `375px`, `390px`, `768px`, and `1440px`.
- Keyboard-only navigation (`Tab`, `Shift+Tab`, `Enter`, `Escape`) reaches all controls with visible `:focus-visible` outlines.
- Every icon-only button has an `aria-label`, every `<img>` has valid `alt` (or `aria-hidden` + `alt=""` if decorative), and modals/drawers expose `role="dialog"` and `aria-modal="true"`.
- `prefers-reduced-motion: reduce` disables continuous non-essential motion loops.

### Layer 5: Performance & Runtime Hygiene

- Verify `requestAnimationFrame` loops and WebGL contexts pause when hidden (`IntersectionObserver` + `visibilitychange`) and clean up on unmount.
- Confirm hero media uses priority loading (`priority` or preload) and remote images define responsive `sizes`.
- Inspect production route output sizes from `next build` for unexpected bloat.

## Report Format

ALWAYS present test findings using this exact structure:

```markdown
# Web QA Report — [Project Name]

## Summary
- Overall Status: [PASS / FAIL / PASS WITH WARNINGS]
- Routes Tested: [list]
- Viewports Tested: Desktop (1440x900), Mobile (390x844)

## Check Matrix
| Layer | Status | Findings |
| :--- | :--- | :--- |
| 1. Build & Types | PASS/FAIL | ... |
| 2. Assets & Markup | PASS/FAIL | ... |
| 3. Interactive Flows | PASS/FAIL | ... |
| 4. Responsive & A11y | PASS/FAIL | ... |
| 5. Performance Hygiene | PASS/FAIL | ... |

## Issues Found
- [Blocker / Major / Minor] Description and exact file path

## Sign-Off
Ready for deployment: [Yes / No]
```
