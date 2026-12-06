# Detailed Browser, Accessibility & Performance Checklist

## 1. Interactive Functional Matrix
- **Navigation**: Every top-nav item (`Home`, `Projects`, `About`, `Contact`) transitions cleanly with updated active indicator. Mobile drawer opens, navigates, and closes on selection.
- **Command Palette (`Ctrl+K` / `Cmd+K`)**:
  - Opens via keyboard shortcut and via header button.
  - Filters pages, project studies, and actions dynamically.
  - Arrow keys move selection; `Enter` executes; `Escape` closes.
- **Hero Interactive Explorer**:
  - Cluster filter tabs (`All`, `AI & RAG`, `Vision`, `Data & BI`) filter visible nodes.
  - Moving pointer updates nearest-neighbor `k-NN` similarity scores.
  - Clicking a node or `Inspect` opens the corresponding Case Study Drawer.
- **Projects & RAG Demo**:
  - Category filter tabs update the visible project list.
  - Clicking preset queries in `Interactive RAG Pipeline Preview` updates chunk source, similarity score, and synthesized response.
  - Case study drawer displays problem, architecture steps, metrics, tech stack, and closes via button, backdrop click, or `Escape`.
- **About & Physics Stack**:
  - `Burst` launches orbs upward and retains them within the sandbox bounds.
  - `Zero-G float` toggles gravity cleanly.
  - Hovering/dragging updates the top-left tool readout pill.
  - `Reset` respawns orbs cleanly.
- **Contact Form**:
  - Empty name, invalid email, and <10 char message show clear inline alerts.
  - Valid submission transitions to the prepared confirmation state with working `mailto:` handoff.
  - `Copy email` copies address and reflects `Copied` state.

## 2. Accessibility & Motion Checks
- Skip link (`Skip to main content`) appears on first `Tab` press.
- `document.documentElement.scrollWidth <= window.innerWidth` at `390px` and `1440px`.
- Dialogs (`CommandPalette`, `ProjectDrawer`) use `role="dialog"` and `aria-modal="true"`.
- Reduced motion (`prefers-reduced-motion: reduce`) disables Lenis smooth scroll and continuous canvas particle loops.
