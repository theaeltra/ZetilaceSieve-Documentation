# Interaction Specification — Documentation Experience

## 1. Interaction principles

- Navigation should be fast, legible, and predictable.
- Interactions must be keyboard- and touch-operable; hover is never the only affordance.
- Keep primary article text available without JavaScript where practical.
- Persist only benign preferences such as theme; do not track reading behavior.
- Respect reduced motion, browser zoom, and system contrast preferences.

## 2. Global header

- Brand mark/wordmark returns to the documentation home.
- Global “Docs” link and release link.
- Search launcher showing `⌘ K` on Apple platforms and `Ctrl K` elsewhere.
- Theme toggle with an accessible name describing the destination theme.
- Mobile navigation button exposes expanded state and opens a focus-managed menu.
- Header remains compact; avoid a tall marketing nav on article pages.

## 3. Sidebar and article navigation

- Sidebar groups match the sitemap; current page and expanded section are programmatically and visually indicated.
- Selecting a route updates the URL and returns focus to the article heading or main landmark.
- On mobile, the sidebar opens as a dialog/drawer, closes on Escape and selection, traps focus while open, and restores focus to its trigger.
- Table of contents is generated from article headings, supports nested levels, and highlights the current section without stealing focus.
- Previous/Next links follow the declared content order, not file-system order.

## 4. Local search

- Search should index published documentation content locally at build time or load a same-origin static index.
- No third-party search request, telemetry, or remote indexing service in the first release.
- Keyboard: open with `Ctrl/Cmd+K`, type to filter, arrows to navigate, Enter to open, Escape to close.
- Pointer: click result to navigate; clear query has an explicit button.
- Announce result count and no-result state to assistive technology.
- Search results show page title, section context, and a short matched excerpt.
- Search index must omit drafts and non-published version pages.

## 5. Code and command blocks

- Syntax highlighting must preserve readable contrast in both themes.
- Copy control is a real button with an accessible name; announce success/failure in a polite live region.
- Long lines scroll horizontally within the code surface; they must not widen the page.
- Optional package-manager tabs (npm/pnpm/Yarn/Bun) are synchronized per code block only if content variants are maintained and tested.
- Mark language and runtime explicitly. Sieve requires Node.js even when Bun is used to install the package.
- Never add shell commands that modify the user's project without explaining their effect.

## 6. Theme

- Light theme is the default: warm parchment surfaces and dark readable text.
- Dark theme uses a quiet obsidian palette; preserve contrast for code and semantic statuses.
- On first visit, respect `prefers-color-scheme`; after a user change, store the selected preference locally.
- Avoid a flash of the wrong theme where a small pre-hydration preference script is warranted; keep it privacy-safe and CSP-aware.
- Theme toggle works with keyboard, exposes state, and uses no animation when reduced motion is requested.

## 7. Release/version controls

- Display `Sieve v1.0.1` as the product version and `Schema 1.0.0` only where report contracts are discussed.
- A version selector only appears once at least two complete documentation versions are available.
- Do not silently route old-version links to current docs; provide an explicit “version unavailable” or migration path.

## 8. Responsive behavior

- Desktop: three-column docs shell where space allows (sidebar, article, table of contents).
- Tablet: collapse the right table of contents before constraining the article.
- Mobile: one reading column with a dedicated nav drawer and visible search/theme controls.
- Tables can scroll horizontally or transform into readable stacked rows; never clip critical fields.
- Touch targets should be comfortably sized and spaced.

## 9. Error and empty states

- Search empty state: show a clear message and links to popular sections.
- 404: preserve the docs shell, offer search, home, and report-issue links.
- Broken/outdated release link: avoid hardcoded assumptions; validate links during build or release checks.
- Clipboard failure: keep the code selectable and show a non-blocking explanation.
