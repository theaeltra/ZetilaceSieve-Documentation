# Quality, Accessibility, Privacy, and Release Gates

## 1. Accessibility baseline

Target WCAG 2.2 AA for the core experience and validate with automated and manual checks.

- Semantic landmarks: header, nav, main, complementary, and footer where appropriate.
- One clear H1 per page and correctly nested headings.
- All navigation, dialogs, toggles, tabs, and copy controls work with keyboard alone.
- Visible focus indicator on every interactive element; do not suppress outlines without a replacement.
- Search and mobile navigation announce state and results to screen readers.
- Contrast must be measured for text, controls, focus rings, code syntax, and status badges in both themes.
- Color is never the sole indicator for status, active navigation, or errors.
- Respect reduced motion, text zoom, browser zoom, and forced-colors/high-contrast modes.
- Provide meaningful alt text for informative imagery and empty alt text for decorative marks.

## 2. Responsive and content quality

- Test at narrow mobile, tablet, laptop, and wide desktop widths.
- No horizontal page overflow; code blocks and wide tables have contained scrolling.
- Long titles, nested sidebars, translated strings, and empty search results remain usable.
- Proofs and API examples remain readable at 200% zoom.
- Copy commands must remain text-selectable if JavaScript fails.

## 3. Performance

- Prefer static rendering and server components; keep client JavaScript scoped to search, theme, and navigation interactions.
- Avoid large animation, chart, or icon dependencies.
- Use self-hosted assets and responsive images; do not load external fonts at runtime.
- Establish and measure budgets before release. Suggested starting guardrails: Lighthouse Performance >=90 on representative routes, no avoidable layout shift, and no single interaction requiring a large client bundle.
- Do not claim a score until tested on a production build and documented environment.

## 4. Privacy and security

- No analytics or telemetry by default.
- No remote search indexing and no collection of user search queries.
- Never transmit source code, manifests, lockfiles, reports, or local OSV data.
- No browser playground that executes arbitrary code in the first release.
- Clearly separate outbound links to GitHub/npm from local site behavior.
- Review Markdown/MDX raw HTML policy and sanitize untrusted content.

## 5. SEO and metadata

- Unique title and description per published route.
- Canonical URLs only after a production hostname is confirmed.
- `sitemap.xml` contains published pages only; `robots.txt` does not expose drafts.
- Open Graph/social preview uses approved logo assets and correct theme contrast.
- JSON-LD only where it provides accurate structured information; do not add decorative structured data.
- Include meaningful 404 and redirect behavior for moved/renamed versioned routes.

## 6. Required automated checks

Before a production deploy, run the checks supported by the project and document their actual output:

- TypeScript typecheck (add a script only after verifying the current project setup).
- ESLint using the installed config.
- `next build` using the installed Next.js version.
- Internal-link and route validation.
- Markdown frontmatter/content schema validation if a content pipeline is introduced.
- Search-index build and published/draft filtering tests.
- Accessibility automated scan on representative routes.
- Bundle/build output review for unintended remote resources.

## 7. Required manual checks

- Complete installation → first scan journey on a clean sample project.
- Navigate all critical pages using keyboard only.
- Test search with exact commands, synonyms, punctuation, and no-result queries.
- Switch themes, reload, and confirm preference behavior.
- Test mobile nav open/close, focus return, Escape handling, and screen-reader labels.
- Verify code copy success and clipboard failure fallback.
- Test links to GitHub, npm packages, release tags, and source docs.
- Confirm page claims and examples match current release `1.0.1` and schema `1.0.0`.

## 8. Release gate

A docs release is ready only when:

- All critical routes are published and linked.
- No broken internal links or placeholder create-next-app content remains.
- Product facts have source references and command snippets have been tested.
- Keyboard, mobile, contrast, reduced-motion, and 200% zoom checks pass.
- Build, lint, typecheck, and content/link validation pass.
- Release version, schema version, and domain metadata are correct.
- No unapproved font, analytics, search, or code-execution service is introduced.
