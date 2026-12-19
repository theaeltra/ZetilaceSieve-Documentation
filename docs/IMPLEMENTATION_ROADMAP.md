# Implementation Roadmap — Sieve Documentation Website

This roadmap records the planned implementation sequence and acceptance criteria. The website implementation now exists in source; the phase checklist remains a validation guide and does not claim deployment, owner approval, or production readiness.

## Phase A — Foundation and decisions

- Review this planning set with the project owner.
- Confirm site hostname, logo assets, content language, and package-manager support policy.
- Inspect Next.js `16.5.3` local documentation and current starter conventions.
- Decide the content format (plain Markdown/MDX or curated source sync) and versioning policy.
- Record dependency decisions before adding packages.

**Acceptance:** product boundary and visual direction approved; current app scaffold and source remain untouched until implementation begins.

## Phase B — Visual and navigation system

- Define semantic light/dark tokens inspired by the identity reference.
- Replace starter metadata and placeholder page only after approval.
- Build responsive header, sidebar, article shell, breadcrumb, table of contents, and footer.
- Add accessible theme switching and reduced-motion behavior.

**Acceptance:** shell works at mobile/tablet/desktop sizes, has no placeholder Next.js content, and passes keyboard/contrast checks.

## Phase C — Core learning path

- Publish product overview, installation, getting started, first scan, CLI overview, status/concepts, and troubleshooting.
- Add version label for package `1.0.1` and schema `1.0.0`.
- Test every command against the release artifacts.

**Acceptance:** a new user can install and complete a first scan from the website using a supported package manager.

## Phase D — Search and code interactions

- Add local search index and accessible search dialog.
- Add code-block language labels, copy controls, keyboard interaction, and optional package-manager variants.
- Add active article TOC, heading anchors, and previous/next navigation.

**Acceptance:** search works without a hosted service; all controls work with keyboard and touch and provide accessible state announcements.

## Phase E — Advanced product guides

- Add graph/report guides, Intel, Reachability, Impact, MCP, CI, privacy/security, and supported-platform content.
- Add JSON schema and SARIF explanations with small verified examples.
- Add migration/release pages from the changelog.

**Acceptance:** every shipped CLI command, MCP tool, output contract, and platform-specific behavior has accurate documentation.

## Phase F — Production readiness

- Add metadata, sitemap, robots, social preview, canonical routes, and final domain configuration.
- Run build, lint, typecheck, internal-link validation, accessibility scans, and manual tests.
- Test Android/Termux guidance and clean-install examples against published `1.0.1` packages.
- Confirm privacy defaults, no external CDN dependencies, and no starter content remains.

**Acceptance:** all release gates in `QUALITY_AND_ACCESSIBILITY.md` pass and the owner approves deployment.

## Change control

- Keep documentation-only planning separate from product source changes.
- Track implementation decisions that depart from this plan with a short rationale.
- Do not describe planned pages/features as live until routes are deployed and verified.
- Update this roadmap when scope or release priorities change.
