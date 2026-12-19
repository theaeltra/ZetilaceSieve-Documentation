# Zetilace Sieve Documentation

A calm, local-first documentation website for Zetilace Sieve, built with the project's existing Next.js App Router, React, TypeScript, and Tailwind CSS setup.

## Project boundary

This directory is the documentation-website project. It is separate from the Sieve product repository at `/data/data/com.termux/files/home/projects/Zetilace-Sieve`; that repository is used only as a read-only source of product facts. Website changes must remain within this project. Do not commit or push without explicit authorization.

## Product baseline

- Current Sieve package release: **1.0.1**.
- JSON report schema: **1.0.0** (distinct from the package release).
- Runtime requirement: **Node.js `>=22.18.0`**.
- Sieve analyzes TypeScript and JavaScript dependency graphs and source usage locally.
- OSV snapshots are provided by users locally; Sieve does not fetch them or upload source code.

Product behavior and CLI examples are verified against the product repository's documentation, manifests, source, changelog, and v1.0.1 CLI/MCP `--help` output. The planning documents in `docs/` remain the design and acceptance brief.

## Run locally

```bash
npm run dev
```

Open the local URL printed by Next.js. The site uses a typed content manifest in `content/docs.ts`; documentation routes, navigation, and the search index are derived from that published manifest. Search is local, with no hosted search service or query submission.

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

There is no typecheck script in `package.json`; use the TypeScript compiler command above.

## Implementation notes

- App Router routes are statically generated from the curated documentation manifest.
- The standard `dev` and `build` scripts select Webpack explicitly. Next.js 16.5.3's Turbopack requires native bindings unavailable in this Android/ARM64 WASM runtime; the Webpack production build passes here. This also keeps local development usable in Termux.
- Client components are limited to local search, theme preference, code copying, active table of contents, mobile navigation, and route-focus behavior.
- No additional runtime dependencies or remote font/CDN assets are used.
- No production hostname is configured, so canonical URLs are intentionally omitted. `NEXT_PUBLIC_SITE_URL` enables absolute sitemap entries and the robots sitemap directive at deployment time; without it, the sitemap contains no guessed-domain URLs.

## Original brief and acceptance criteria

The original design and product brief is retained in `docs/` and remains the reference for scope, quality, and release gates. The site implementation exists in source, but its presence does not mean it has been deployed or approved for production.

| Document | Purpose |
| --- | --- |
| [`docs/PRODUCT_BRIEF.md`](docs/PRODUCT_BRIEF.md) | Audience, goals, and success criteria |
| [`docs/BRAND_DIRECTION.md`](docs/BRAND_DIRECTION.md) | Visual and voice direction |
| [`docs/INFORMATION_ARCHITECTURE.md`](docs/INFORMATION_ARCHITECTURE.md) | Routes, navigation, and versioning |
| [`docs/CONTENT_PLAN.md`](docs/CONTENT_PLAN.md) | Page outlines and factual source references |
| [`docs/INTERACTION_SPEC.md`](docs/INTERACTION_SPEC.md) | Search, code snippets, navigation, theme, and responsive behavior |
| [`docs/TECHNICAL_BLUEPRINT.md`](docs/TECHNICAL_BLUEPRINT.md) | Proposed implementation architecture |
| [`docs/QUALITY_AND_ACCESSIBILITY.md`](docs/QUALITY_AND_ACCESSIBILITY.md) | Accessibility, privacy, SEO, and release gates |
| [`docs/IMPLEMENTATION_ROADMAP.md`](docs/IMPLEMENTATION_ROADMAP.md) | Delivery sequence and acceptance criteria |

The governing principles remain clarity, quiet craftsmanship, scalable organization, and honest evidence. See [`docs/README.md`](docs/README.md) for the original reading order and product source-of-truth policy.
