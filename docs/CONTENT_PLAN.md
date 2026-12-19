# Content Plan — Zetilace Sieve Docs

## 1. Source-of-truth policy

Website copy must be verified against the product repository before publishing. The docs website is a presentation layer, not a second implementation contract.

Product source repository: <https://github.com/theaeltra/Zetilace-Sieve>

Prioritize these sources, in order:

1. Published package manifests and release artifacts for current package/version facts.
2. `packages/cli/src/commands.ts`, command schemas, and `zsieve <command> --help` for CLI arguments and defaults.
3. `docs/SPEC.md`, `docs/ARCHITECTURE.md`, and `docs/SCHEMA.md` for product behavior and contracts.
4. `docs/INSTALLATION_AND_USAGE.md` for verified end-user command examples.
5. `CHANGELOG.md`, tests, and fixtures for release details and examples.
6. README and marketing copy for concise summaries only.

Never infer a feature from a roadmap item or a package name. Mark planned items as planned and do not present them as shipped.

## 2. Page inventory and page requirements

| Page | Reader outcome | Required facts/examples |
| :--- | :--- | :--- |
| Home | Understand Sieve's value and choose a next step | Local-first analysis, evidence model, current version, supported ecosystem |
| Getting started | Complete a first scan | Node requirement, install link, first command, where report is written |
| Installation | Install with npm/pnpm/Yarn/Bun package managers | Node.js runtime distinction, exact `1.0.1` commands, Android/Termux note |
| First scan | Run and interpret a basic scan | Text and JSON examples, options, status summary, output paths |
| Concepts: usage statuses | Understand `USED`, `UNUSED`, `PHANTOM`, etc. | Definitions, proof strength, dynamic ambiguity limits |
| Dependency graph | Understand direct/transitive nodes and paths | Lockfile inputs, shortest paths, duplicate/cycle definitions |
| CLI reference | Find exact behavior for every command | Usage, positionals, options/defaults, output formats, exit codes, examples |
| Reports: JSON | Consume deterministic machine output | Schema `1.0.0`, canonical ordering, path rules, timestamps |
| Reports: SARIF | Integrate findings into code scanning | SARIF 2.1.0, status-to-rule mapping, omitted proof classes where applicable |
| Reports: HTML | Read/share/print a report | Standalone/offline behavior, theme, filters, evidence details, print behavior |
| Intel snapshots | Import local OSV data | Supported local snapshot format, cache, `intel sync/status`, no network fetch |
| Reachability | Interpret vulnerability proofs | `REACHABLE`/`UNREACHABLE`/`INDETERMINATE`, boundaries, call-chain caveats |
| Change impact | Compare package API surfaces | Supported `.d.ts`/directory/tarball inputs, change kinds, mapping limits |
| MCP | Connect read-only tools to an agent | Package isolation, stdio, tools, root containment, configuration |
| CI | Use Sieve as a policy gate | Exit codes, `--fail-on`, SARIF artifact, offline operation |
| Platform support | Check runtime/platform compatibility | Node `>=22.18.0`, package manager vs runtime, Android/Termux v1.0.1 fix |
| Troubleshooting | Resolve common setup/input errors | Node engine mismatch, unsupported `bun.lockb`, missing cache, Android install |
| Releases | See package and schema evolution | Link to release/tag/changelog; distinguish package version from schema version |

## 3. Current factual content baseline

- Current product release: `1.0.1`.
- Current stable JSON schema: `1.0.0`.
- CLI package: `@zetilace/sieve` with `sieve` and `zsieve` binaries.
- MCP package: `@zetilace/sieve-mcp` with `sieve-mcp` and `zsieve-mcp` binaries.
- Runtime requirement: Node.js `>=22.18.0`.
- Supported product areas: JS/TS dependency graph and usage analysis, Node/React/Next/Expo adapters, local OSV snapshot/SQLite cache, vulnerability reachability, API impact, JSON/SARIF/HTML reports, optional MCP.
- v1.0.1 specifically fixes npm installation on Android/Termux ARM64 by removing a mandatory WASI CPU-incompatible dependency and using an Android-only optional fallback.
- The schema did not change in v1.0.1.
- Sieve does not fetch advisory snapshots or upload source code; users supply local OSV data.

## 4. Examples policy

- Each CLI example must be run against the current release before publication.
- Keep examples small and self-contained; prefer fixtures or synthetic package names over real vulnerability claims.
- Use placeholders such as `<repo>`, `<snapshot-dir>`, and `<advisory-id>` consistently.
- Explain whether a command writes a cache/report and where.
- Do not include real secrets, absolute local paths, or claims of security guarantees.
- Include expected output shape only when covered by tests or a reproducible fixture.
- Show `INDETERMINATE` as an honest analysis limit, not a failure or clean result.

## 5. Documentation freshness

At each product release:

1. Confirm package versions, Node engine, binaries, and package manager examples.
2. Re-run every command snippet or reference an automated check that does so.
3. Compare CLI reference tables with current `--help` output.
4. Check schema/version labels and release links.
5. Review Android/Termux compatibility notes and platform-specific dependencies.
6. Update the version selector only after versioned content exists.
