# Information Architecture — Sieve Documentation

## 1. Navigation goals

- Keep the global navigation small and predictable.
- Organize guides by the task a reader wants to complete, not by internal package names alone.
- Keep product overview separate from detailed reference pages.
- Make the selected product version visible and distinguish it from the JSON schema version.
- Preserve direct URLs to each command and feature page.

## 2. Proposed route map

```text
/
├── /docs
│   ├── /docs/getting-started
│   ├── /docs/installation
│   ├── /docs/first-scan
│   ├── /docs/concepts
│   │   ├── /docs/concepts/dependency-graph
│   │   ├── /docs/concepts/usage-statuses
│   │   ├── /docs/concepts/evidence-and-limits
│   │   └── /docs/concepts/workspaces-and-adapters
│   ├── /docs/cli
│   │   ├── /docs/cli/scan
│   │   ├── /docs/cli/trace
│   │   ├── /docs/cli/unused
│   │   ├── /docs/cli/report
│   │   ├── /docs/cli/intel
│   │   ├── /docs/cli/reach
│   │   └── /docs/cli/impact
│   ├── /docs/reports
│   │   ├── /docs/reports/json
│   │   ├── /docs/reports/sarif
│   │   └── /docs/reports/html
│   ├── /docs/intelligence
│   │   ├── /docs/intelligence/osv-snapshots
│   │   └── /docs/intelligence/reachability
│   ├── /docs/change-impact
│   ├── /docs/mcp
│   ├── /docs/ci
│   ├── /docs/platforms
│   │   └── /docs/platforms/android-termux
│   └── /docs/troubleshooting
├── /releases
├── /schema
└── /privacy
```

This is a route proposal, not a requirement to create every page in the first implementation. Start with the first-scan path, then add advanced guides from the roadmap.

## 3. Global navigation

### Desktop

- Brand mark/wordmark and “Docs” label.
- Product-version selector (initially `v1.0.1`).
- Search trigger with visible keyboard hint.
- Theme control.
- Links to Docs, Releases, GitHub, and npm.

### Documentation shell

- Collapsible left sidebar grouped by “Start”, “Understand”, “Commands”, “Advanced”, and “Reference”.
- Main article column with breadcrumb and version label.
- Right-side “On this page” table of contents for long pages.
- Previous/Next links at article end.
- Mobile sidebar in an accessible dialog/drawer with scroll locking and Escape-to-close.

## 4. Version and schema model

Keep these concepts distinct in UI copy:

- **Product/package version:** currently `1.0.1`.
- **Report schema version:** currently `1.0.0`.

A future version selector should not imply that all versions are hosted unless their content exists. Use an explicit current-version route or version selector backed by published content, not a decorative dropdown.

## 5. Landing page sections

1. Compact hero: what Sieve proves, who it is for, current release.
2. Quick value path: graph → source evidence → reachability → change impact.
3. A realistic sample evidence chain with explainable statuses.
4. Supported frameworks and lockfiles.
5. Privacy/local-first guarantee and explicit limitations.
6. Two primary actions: “Read the docs” and “View on GitHub”.
7. Release/maintenance note and links to package registry.

Avoid turning the landing page into a full CLI reference; link readers to task-oriented docs.

## 6. URL and navigation rules

- Use lower-case kebab-case route segments.
- Keep stable slugs even when page titles change.
- Use anchor IDs from descriptive headings; avoid numeric-only anchors.
- Ensure browser back/forward work with search, filters, and navigation.
- External links must be labeled clearly and use safe new-tab behavior only when warranted.
- Add canonical URLs only after the production domain is selected; do not fabricate one in metadata.
