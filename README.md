# Zetilace Sieve Documentation Website

> Planning and product documentation for a professional, interactive documentation website for Zetilace Sieve.

## Project boundary

This directory is the **separate documentation-website project**. It is not the `Zetilace-Sieve` product repository. These files describe the proposed documentation experience and its implementation; they do not implement or modify the Sieve CLI, packages, or the existing Next.js application pages.

**Target project:** `/data/data/com.termux/files/home/projects/zetilace-sive-docs`

**Product repository:** <https://github.com/theaeltra/Zetilace-Sieve>

The existing `app/` directory remains the website scaffold until a separate implementation task is approved.

## Purpose

Plan a dependable documentation home for Sieve that helps developers quickly understand the product, install the CLI, run commands, interpret evidence, use vulnerability and API-impact features, and connect the optional MCP server.

The website should feel professional, modern, calm, and interactive while taking the Zetilace identity PDF as a **design reference—not a rigid template or an instruction to copy every visual element literally**.

## Current product baseline

- Product release: **v1.0.1**.
- JSON report contract: **`schemaVersion: "1.0.0"`**.
- Runtime: **Node.js `>=22.18.0`**.
- CLI package: `@zetilace/sieve` (`sieve` and `zsieve` binaries).
- Optional MCP package: `@zetilace/sieve-mcp` (`sieve-mcp` and `zsieve-mcp` binaries).
- v1.0.1 includes the Android/Termux ARM64 resolver installation fix.

Always verify product facts against the source repository and published package metadata before publishing website content.

## Documentation set

| File | Purpose |
| :--- | :--- |
| [`docs/README.md`](docs/README.md) | Documentation-set index and reading order |
| [`docs/PRODUCT_BRIEF.md`](docs/PRODUCT_BRIEF.md) | Goals, audience, scope, and success criteria |
| [`docs/BRAND_DIRECTION.md`](docs/BRAND_DIRECTION.md) | Adaptable visual and voice direction based on the identity reference |
| [`docs/INFORMATION_ARCHITECTURE.md`](docs/INFORMATION_ARCHITECTURE.md) | Sitemap, navigation model, and version structure |
| [`docs/CONTENT_PLAN.md`](docs/CONTENT_PLAN.md) | Page-by-page content outline and product source-of-truth map |
| [`docs/INTERACTION_SPEC.md`](docs/INTERACTION_SPEC.md) | Search, navigation, code blocks, theme, and responsive interactions |
| [`docs/TECHNICAL_BLUEPRINT.md`](docs/TECHNICAL_BLUEPRINT.md) | Proposed implementation architecture for the existing Next.js scaffold |
| [`docs/QUALITY_AND_ACCESSIBILITY.md`](docs/QUALITY_AND_ACCESSIBILITY.md) | Accessibility, performance, privacy, SEO, and release gates |
| [`docs/IMPLEMENTATION_ROADMAP.md`](docs/IMPLEMENTATION_ROADMAP.md) | Sequenced work plan and acceptance criteria |

## Existing scaffold

The project currently contains a create-next-app starter using Next.js, React, Tailwind CSS, and TypeScript. The implementation documents treat that stack as the starting point, not permission to add dependencies or replace the app automatically. Before writing application code, inspect the installed Next.js documentation and follow the local `AGENTS.md` instructions.

## Design principles

1. **First-Principles Clarity** — explain concepts with precise language and proof-oriented examples.
2. **Quiet Craftsmanship** — low visual noise, fast navigation, deliberate typography, and no decorative bloat.
3. **Built for Compounding Scale** — organize content so future product versions and languages can grow without restructuring.
4. **Open & Accountable** — state compatibility, evidence limits, and uncertainty honestly.

## Proposed first milestone

Create a polished documentation shell and core product journey: overview, installation, first scan, CLI reference, report interpretation, and navigation/search. Add advanced guides for Intel, Reachability, Impact, and MCP using verified v1.0.1 behavior.

See [`docs/IMPLEMENTATION_ROADMAP.md`](docs/IMPLEMENTATION_ROADMAP.md) for milestones and acceptance criteria.
