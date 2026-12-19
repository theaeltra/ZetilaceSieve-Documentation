# Product Brief — Sieve Documentation Website

## 1. Product statement

Create a polished, interactive, trustworthy documentation website for Zetilace Sieve: a deterministic, local-first dependency intelligence engine for TypeScript and JavaScript repositories.

The site should turn Sieve's capabilities and limits into a clear learning path—from installation and first scan through vulnerability reachability, API impact, and MCP integration—without making unsupported product claims.

## 2. Objectives

- Help a new visitor understand Sieve's purpose and supported projects in under a minute.
- Get a developer from installation to a useful first scan with minimal friction.
- Make command options, output formats, status semantics, and exit codes easy to find.
- Explain advanced features using realistic proof chains and explicit uncertainty.
- Keep version-specific documentation aligned with the published packages.
- Reflect Zetilace's calm, architectural, high-craft identity without sacrificing technical readability.
- Work well on desktop and mobile, including narrow screens and assistive technology.

## 3. Audiences

### Primary

- TypeScript/JavaScript maintainers auditing direct and transitive dependencies.
- Platform and security engineers integrating deterministic reports into CI.
- Framework teams using React, Next.js, React Native, or Expo.

### Secondary

- AI coding-agent users configuring the optional read-only MCP server.
- Contributors and reviewers learning Sieve's package boundaries and quality guarantees.
- Technical decision-makers evaluating local-first dependency analysis.

## 4. User journeys

1. **Evaluate:** learn what Sieve proves, what it does not, supported ecosystems, privacy, and current release.
2. **Install:** select a package manager and operating system context, install `@zetilace/sieve`, verify the binary.
3. **First scan:** scan a repository, generate JSON/HTML/SARIF, interpret evidence and diagnostics.
4. **Investigate:** trace dependencies, inspect unused/phantom findings, load local OSV data, inspect reachability proofs, or compare API surfaces.
5. **Integrate:** add CI policy flags or connect the read-only MCP package to an agent.
6. **Troubleshoot:** find platform requirements, common input errors, Android/Termux guidance, and support links.

## 5. Scope

### In scope

- Product overview and value model.
- Installation, compatibility, quickstart, and complete CLI reference.
- Explanation of graph, analyzer statuses, reporters, local Intel cache, Reachability, Impact, and MCP.
- Tutorials with tested, copyable examples.
- Version-aware content for the v1.0.1 package release and schema v1.0.0.
- Responsive navigation, local documentation search, command/snippet copy, code tabs, light/dark theme, and accessible anchor links.
- Search engine metadata, social sharing metadata, sitemap, and robots policy.

### Out of scope for the first implementation

- Changing Sieve packages, CLI behavior, schemas, or release metadata.
- Replacing the Next.js scaffold before reviewing this plan and current Next.js local docs.
- A hosted vulnerability database, user accounts, telemetry, source upload, or an online playground that runs user code.
- Claims of exhaustive static analysis, opaque risk scoring, or guaranteed vulnerability safety.
- Reproducing the identity PDF page-for-page or treating its web palette as immutable.

## 6. Success measures

- A first-time visitor can reach the install guide and complete a first scan using one clear path.
- Every public CLI command and MCP tool has an accurate reference page or section.
- Product statements and examples are traceable to a source-of-truth file or test.
- Search works with keyboard, mouse, and screen reader; it returns useful local results without a hosted search service.
- No critical accessibility violations; keyboard focus and reduced-motion behavior are verified.
- Production build, typecheck, lint, and link checks pass.
- Mobile navigation, code examples, and tables remain usable at narrow widths.
- The documentation website never implies that user source code is uploaded or analyzed remotely.

## 7. Content language

Use clear, concise English as the initial site language to match the public Sieve product documentation. Keep copy structured for future Indonesian localization. Avoid mixing translations line-by-line in the initial release; add a language selector only when a complete, maintained translation exists.
