# Technical Blueprint — Documentation Website

## 1. Current scaffold (observed)

The destination project currently contains a Next.js App Router starter. Its manifest records:

- Next.js `16.5.3`.
- React and React DOM `19.3.1`.
- Tailwind CSS `4.3.3` and Tailwind PostCSS integration.
- TypeScript `^5` and ESLint `^10`.
- Scripts: `dev`, `build`, `start`, and `lint`.

The root `README.md` and `app/page.tsx` were still the create-next-app starter when this brief was written. These notes describe planned direction only. Before implementing, inspect local Next.js documentation under `node_modules/next/dist/docs/` and obey the project `AGENTS.md`; the installed Next.js version may differ from general online examples.

## 2. Architecture goals

- Keep the site statically rendered or server-rendered wherever possible; reserve client components for interactions that need them.
- Keep content independent from layout components so sidebar, search, and version views can be tested separately.
- Maintain a single content inventory with metadata: title, summary, route, section, version, status, last-reviewed date, and source references.
- Avoid unnecessary runtime dependencies and client JavaScript.
- Keep search and preferences local; no account or telemetry subsystem.
- Generate metadata and canonical URLs from configuration only after the production domain is confirmed.

## 3. Proposed content system

Evaluate two options before choosing:

1. **MD/MDX content in the website repository** — straightforward static content and colocated examples.
2. **Curated content synced from the product repository** — avoids duplicated authoritative prose, but requires a clear versioned sync/review workflow.

Do not add an MDX or search package without checking compatibility with the installed Next.js 16.5.3, React 19.3.1, TypeScript 5, and Tailwind 4.3.3. Review current stable package versions and the local Next docs before dependency changes.

The first implementation may use plain Markdown content and a build-time local search index. A manually maintained typed content manifest is preferable to broad filesystem magic if it keeps routing deterministic.

## 4. Suggested content model

```ts
type DocPageMeta = {
  slug: string;
  title: string;
  description: string;
  section: string;
  version: "1.0.1";
  schemaVersion?: "1.0.0";
  status: "published" | "draft";
  lastReviewed: string;
  sourceRefs: string[];
};
```

This shape is illustrative only. Adapt it to existing route/type conventions instead of copying blindly. Draft pages must never enter search results, sitemap, or production navigation.

## 5. Route rendering

- Use App Router route segments for docs pages and stable kebab-case slugs.
- Render static docs at build time unless a real requirement needs request-time data.
- Use Next metadata APIs for page title, description, Open Graph, and canonical URLs.
- Build the page table of contents from semantic headings.
- Provide `not-found` handling within the documentation shell.
- Avoid `next/font/google` at runtime for brand fonts if the goal is no external font dependency. Use approved local font files only if available, or system fallbacks.

## 6. Component boundaries (proposed)

```text
app/
├── layout.tsx                 # Root metadata, fonts, theme bootstrap
├── page.tsx                   # Docs landing page
├── docs/[[...slug]]/page.tsx  # Documentation route, subject to Next 16 docs review
└── not-found.tsx              # Branded docs 404

components/
├── site-header/
├── docs-sidebar/
├── article-layout/
├── table-of-contents/
├── command-block/
├── search-dialog/
├── theme-toggle/
└── docs-footer/

content/
├── docs/                       # Approved versioned content
└── navigation.ts               # Explicit navigation order
```

This is a planning tree, not a directive to implement catch-all routes without checking current Next.js routing guidance.

## 7. Styling direction

- Use the existing Tailwind CSS setup for layout utilities only where it improves consistency.
- Define named CSS custom properties for brand-neutral semantic roles (surface, text, border, accent, focus, code).
- Keep colors and typography tokens in one source rather than scattering literals.
- Use CSS grid/flexbox with a narrow article measure and responsive breakpoints.
- Do not add shadows, glossy gradients, or decorative motion by default.
- Use high-contrast code blocks with overflow containment and clear language labels.

## 8. Search implementation direction

A same-origin, build-generated index is preferred. Search should:

- Include published title, description, heading, and excerpt fields only.
- Exclude code-heavy or sensitive build artifacts if indexing them adds little user value.
- Be deterministic and regenerated during build/content changes.
- Work offline after the docs site has loaded where feasible.
- Avoid sending queries to third-party services.

Search-library selection is an implementation decision; benchmark bundle cost, Unicode/tokenization behavior, accessibility, and Next compatibility before adding one.

## 9. Security and privacy architecture

- Documentation content is trusted only after review; escape rendered untrusted strings and sanitize any supported raw HTML/MDX.
- Do not execute code examples in the browser or server.
- Add a restrictive Content Security Policy compatible with Next's actual asset strategy when deployment configuration is known.
- Keep user search query and theme preference local; no analytics by default.
- Do not store project scans, source code, OSV snapshots, or user package data on this website.

## 10. Dependency and deployment policy

- Keep `package-lock.json` authoritative unless the owner explicitly chooses another manager.
- Before installing anything, check registry and installed docs for current compatibility.
- Do not add CMS, hosted search, icon pack, animation framework, or font CDN just for convenience.
- Select deployment domain and platform separately; the company identity PDF lists an initial web property but does not confirm the docs production domain.
