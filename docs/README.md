# Documentation Set

This folder preserves the product and implementation brief for the Zetilace Sieve documentation website. The website implementation now exists in source, but this planning set remains the reference for scope and acceptance criteria; it does not imply that the site is deployed or approved for production.

## Reading order

1. [Product brief](PRODUCT_BRIEF.md) — why the site exists, who it serves, and how success is measured.
2. [Brand direction](BRAND_DIRECTION.md) — how to translate the Zetilace identity reference into a readable documentation interface.
3. [Information architecture](INFORMATION_ARCHITECTURE.md) — routes, navigation, and versioning.
4. [Content plan](CONTENT_PLAN.md) — page outlines and factual source-of-truth references.
5. [Interaction specification](INTERACTION_SPEC.md) — search, code snippets, navigation, theme, and responsive behavior.
6. [Technical blueprint](TECHNICAL_BLUEPRINT.md) — proposed use of the current Next.js scaffold.
7. [Quality and accessibility](QUALITY_AND_ACCESSIBILITY.md) — validation standards and release gates.
8. [Implementation roadmap](IMPLEMENTATION_ROADMAP.md) — delivery sequence and acceptance criteria.

## Normative language

- **Must** means a release-blocking requirement.
- **Should** means a strong default that may be changed with a documented reason.
- **May** means an optional enhancement.

The visual identity reference is intentionally treated as a starting point. The final website may adapt layout, color roles, typography, and interactions to improve accessibility, technical-document readability, and responsive behavior while retaining a recognizable Zetilace character.

## Product source of truth

The product repository is <https://github.com/theaeltra/Zetilace-Sieve>. Its source code, `README.md`, `docs/SPEC.md`, `docs/ARCHITECTURE.md`, `docs/SCHEMA.md`, `docs/DESIGN_SYSTEM.md`, `docs/INSTALLATION_AND_USAGE.md`, `CHANGELOG.md`, package manifests, and CLI `--help` output take precedence over summaries in this planning set.

Product baseline recorded for this brief: Sieve **v1.0.1**, JSON schema **1.0.0**, Node.js **>=22.18.0**. Recheck these values when preparing a production site release.
