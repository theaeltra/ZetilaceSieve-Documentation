export type DocBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; id: string; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "code"; language: "bash" | "json" | "text"; label?: string; code: string }
  | { type: "callout"; tone: "note" | "caution"; title: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export type DocPage = {
  slug: string;
  title: string;
  summary: string;
  section: string;
  reviewed: string;
  sources: string[];
  blocks: DocBlock[];
};

export const docs: DocPage[] = [
  {
    slug: "getting-started",
    title: "Getting started",
    summary: "Install Sieve, run a first local scan, and follow the evidence into the next question.",
    section: "Start",
    reviewed: "2026-12-20",
    sources: ["README.md", "docs/INSTALLATION_AND_USAGE.md", "packages/cli/package.json"],
    blocks: [
      { type: "paragraph", text: "Sieve maps a JavaScript or TypeScript repository's dependency graph and looks for source evidence behind declared package usage. Start with a local scan; the report is a record of what the analyzer could establish, not a claim that every runtime path was observed." },
      { type: "heading", level: 2, id: "requirements", text: "Requirements" },
      { type: "paragraph", text: "Run Sieve with Node.js >=22.18.0. npm, pnpm, Yarn, or Bun can install the package, but Node.js remains the supported execution runtime—including when Bun is the package manager." },
      { type: "code", language: "bash", label: "Check the runtime", code: "node --version" },
      { type: "heading", level: 2, id: "install-and-scan", text: "Install and scan" },
      { type: "paragraph", text: "For a reproducible setup, install the current CLI release in the repository you want to inspect and run the scan from its root." },
      { type: "code", language: "bash", label: "npm · Sieve 1.0.1", code: "npm install --save-dev @zetilace/sieve@1.0.1\nnpm exec -- sieve scan ." },
      { type: "paragraph", text: "The default scan prints a human-readable summary. Add --format json or --format sarif and --out <path> to save a machine-readable report. Sieve reads local manifests, supported lockfiles, source files, workspace layout, and framework configuration." },
      { type: "heading", level: 2, id: "choose-a-next-step", text: "Choose a next step" },
      { type: "list", items: ["Use First scan to understand a report and save JSON or SARIF output.", "Use Usage statuses to interpret USED, UNUSED, PHANTOM, and INDETERMINATE correctly.", "Use CLI reference to look up exact command options and defaults.", "Use Local Intel and Reachability only after importing an OSV snapshot you already have locally."] },
      { type: "callout", tone: "note", title: "Local-first by design", text: "Sieve does not upload source code and does not download OSV snapshots. Package installation may contact the package registry; analysis and snapshot import operate on local inputs." },
      { type: "heading", level: 2, id: "version-labels", text: "Two versions, two meanings" },
      { type: "paragraph", text: "The current Sieve package release is 1.0.1. JSON reports use schemaVersion 1.0.0. The v1.0.1 release did not change the report schema." },
    ],
  },
  {
    slug: "installation",
    title: "Installation",
    summary: "Install the v1.0.1 CLI with your package manager and run it using the supported Node.js runtime.",
    section: "Start",
    reviewed: "2026-12-20",
    sources: ["docs/INSTALLATION_AND_USAGE.md", "packages/cli/package.json", "CHANGELOG.md"],
    blocks: [
      { type: "paragraph", text: "Sieve is published as @zetilace/sieve. Pin 1.0.1 when you want a reproducible install. The package manager is separate from the runtime: execute Sieve with Node.js >=22.18.0." },
      { type: "heading", level: 2, id: "check-node", text: "Check Node.js" },
      { type: "code", language: "bash", code: "node --version" },
      { type: "heading", level: 2, id: "package-managers", text: "Install with a package manager" },
      { type: "code", language: "bash", label: "npm", code: "npm install --save-dev @zetilace/sieve@1.0.1\nnpm exec -- sieve --version" },
      { type: "code", language: "bash", label: "pnpm", code: "pnpm add --save-dev @zetilace/sieve@1.0.1\npnpm exec sieve --version" },
      { type: "code", language: "bash", label: "Yarn", code: "yarn add --dev @zetilace/sieve@1.0.1\nyarn run sieve --version" },
      { type: "code", language: "bash", label: "Bun package manager · Node.js runtime", code: "bun add --dev @zetilace/sieve@1.0.1\nnode ./node_modules/@zetilace/sieve/dist/index.js --version" },
      { type: "paragraph", text: "The CLI exposes equivalent sieve and zsieve binaries. Use zsieve if another installed tool already uses the name sieve." },
      { type: "heading", level: 2, id: "android-termux", text: "Android and Termux" },
      { type: "paragraph", text: "Sieve v1.0.1 includes an Android-only optional resolver fallback for Android/Termux ARM64 when the native resolver cannot load. Use v1.0.1 or later on this platform; v1.0.0 included an incompatible mandatory WASI dependency." },
      { type: "callout", tone: "caution", title: "Installation is not analysis", text: "Package managers need registry access to install published packages. That is distinct from Sieve analysis: source files are not uploaded, and Sieve does not fetch OSV snapshots." },
    ],
  },
  {
    slug: "first-scan",
    title: "First scan",
    summary: "Run a repository scan, save a report, and read findings as evidence with explicit limits.",
    section: "Start",
    reviewed: "2026-12-20",
    sources: ["docs/INSTALLATION_AND_USAGE.md", "docs/SCHEMA.md", "packages/cli/src/commands.ts"],
    blocks: [
      { type: "paragraph", text: "Run commands from the repository root. You can also pass a repository directory as the positional argument. The scan inspects the dependency graph and source usage without uploading project files." },
      { type: "heading", level: 2, id: "human-readable-scan", text: "Start with a readable summary" },
      { type: "code", language: "bash", code: "npm exec -- sieve scan ." },
      { type: "heading", level: 2, id: "save-json", text: "Save JSON for automation" },
      { type: "code", language: "bash", code: "npm exec -- sieve scan . --offline --format json --out .sieve/report.json" },
      { type: "paragraph", text: "The --offline option marks the report as explicitly offline. Sieve does not make network requests during scan, with or without that flag. JSON output uses schemaVersion 1.0.0 and deterministic ordering; generatedAt is optional and omitted in deterministic snapshot mode." },
      { type: "heading", level: 2, id: "read-the-result", text: "Read the result" },
      { type: "steps", items: [
        { title: "Look at the summary", text: "Review workspace and dependency counts, duplicates, cycles, usage statuses, and diagnostics." },
        { title: "Follow evidence", text: "For proven source references, inspect the reported relative file, line, specifier, adapter, and proof strength." },
        { title: "Keep uncertainty visible", text: "Dynamic loading, unresolved specifiers, and other ambiguity may lead to INDETERMINATE. Do not treat it as a clean result or a vulnerability verdict." },
        { title: "Choose a focused command", text: "Use trace for package paths and direct usages; use unused for UNUSED, PHANTOM, and INDETERMINATE findings." },
      ] },
      { type: "heading", level: 2, id: "sarif", text: "Export SARIF" },
      { type: "code", language: "bash", code: "npm exec -- sieve scan . --format sarif --out sieve.sarif --fail-on phantom" },
      { type: "paragraph", text: "A policy threshold can make a completed command exit with code 1. See CI for exit-code semantics and an integration example." },
    ],
  },
  {
    slug: "concepts/usage-statuses",
    title: "Usage statuses",
    summary: "Understand what each dependency usage label represents—and what it does not establish.",
    section: "Understand",
    reviewed: "2026-12-20",
    sources: ["README.md", "docs/SPEC.md", "docs/SCHEMA.md", "docs/ARCHITECTURE.md"],
    blocks: [
      { type: "paragraph", text: "Sieve classifies package usage from static source evidence and framework-aware conventions. A status is a bounded statement about evidence found by the analyzer, not a universal proof about every execution path." },
      { type: "table", headers: ["Status", "Meaning"], rows: [
        ["USED", "A proven source reference, such as a static import, re-export, require(), or JSX runtime use."],
        ["CONFIG_OR_PLUGIN", "Recognized through supported configuration, plugins, scripts, or tooling conventions."],
        ["INTERNAL_WORKSPACE", "A package belonging to the same monorepo workspace."],
        ["UNUSED", "Declared but no proven reference was found and no dynamic ambiguity touching it was detected."],
        ["PHANTOM", "Imported by source code but not declared by that workspace."],
        ["INDETERMINATE", "Static analysis cannot safely decide, for example because of dynamic loading or opaque native linking."],
      ] },
      { type: "heading", level: 2, id: "proof-strength", text: "Proof strength and source" },
      { type: "paragraph", text: "Evidence records can identify a file, line, column, import specifier, adapter, boundary, and proof strength. PROVEN means a source reference was directly established; ADAPTER means a supported framework convention was recognized; INDETERMINATE records unresolved uncertainty." },
      { type: "heading", level: 2, id: "dynamic-code", text: "Dynamic code stays uncertain" },
      { type: "paragraph", text: "Expressions such as require(variable), import(expression), eval(), or opaque plugin behavior can prevent static resolution. Sieve reports diagnostics and may downgrade the relevant result to INDETERMINATE rather than guessing that a package is unused or safe." },
      { type: "callout", tone: "caution", title: "Do not collapse the labels", text: "INDETERMINATE is neither USED nor UNUSED. It is not a pass, a finding of vulnerability, or evidence that a dependency is safe." },
    ],
  },
  {
    slug: "concepts/dependency-graph",
    title: "Dependency graph",
    summary: "See how workspace manifests and lockfiles become nodes, edges, paths, cycles, and duplicates.",
    section: "Understand",
    reviewed: "2026-12-20",
    sources: ["README.md", "docs/ARCHITECTURE.md", "docs/SCHEMA.md"],
    blocks: [
      { type: "paragraph", text: "The graph combines workspace declarations with the resolved dependency structure in supported lockfiles. It separates directly declared dependencies from transitive packages and retains workspace context." },
      { type: "heading", level: 2, id: "supported-lockfiles", text: "Supported lockfiles" },
      { type: "list", items: ["npm package-lock.json v2 and v3 (v1 has a graceful warning).", "pnpm-lock.yaml layouts v6 and v9.", "Yarn Classic v1 and Yarn Berry lockfiles.", "Bun's text bun.lock (JSONC). Binary bun.lockb is unsupported and produces an explicit input error."] },
      { type: "heading", level: 2, id: "paths-cycles-duplicates", text: "Paths, cycles, and duplicates" },
      { type: "paragraph", text: "Sieve reports shortest dependency paths from workspace roots, detects graph cycles, and groups multiple resolved versions by package name. Path output can be capped for display with --max-paths; this does not change the meaning of the complete dependency graph." },
      { type: "code", language: "bash", code: "npm exec -- sieve trace lodash --workspace apps/web --max-paths 10 --format json" },
      { type: "heading", level: 2, id: "workspace-context", text: "Workspace context" },
      { type: "paragraph", text: "Monorepo packages are represented as INTERNAL_WORKSPACE rather than being misreported as external npm dependencies. Usage and declared dependency sections are associated with the workspace that contains them." },
    ],
  },
  {
    slug: "concepts/evidence-and-limits",
    title: "Evidence and limits",
    summary: "Learn what static analysis can establish, which diagnostics preserve uncertainty, and where review remains necessary.",
    section: "Understand",
    reviewed: "2026-12-20",
    sources: ["docs/SPEC.md", "docs/ARCHITECTURE.md", "docs/SCHEMA.md", "README.md"],
    blocks: [
      { type: "paragraph", text: "Sieve uses syntax-aware TypeScript and JavaScript analysis, module resolution, dependency graph data, and framework adapters. Reports expose evidence and diagnostics so readers can inspect how a classification was reached." },
      { type: "heading", level: 2, id: "evidence-chain", text: "Follow an evidence chain" },
      { type: "paragraph", text: "A source usage record can point from a workspace and package to a file, line, column, import specifier, adapter, and proof strength. Graph paths explain how a transitive package is connected to its workspace." },
      { type: "heading", level: 2, id: "known-limits", text: "Known limits" },
      { type: "list", items: ["Dynamic imports and require expressions may not resolve to a statically known package.", "eval(), opaque bundler plugins, and runtime-generated behavior cannot be treated as ordinary static imports.", "Native autolinking or platform behavior that cannot be checked offline may remain INDETERMINATE.", "An unsupported binary bun.lockb is rejected; Sieve does not guess its contents.", "A reported UNREACHABLE proof is bounded by the analyzed entry points, supported syntax, and available local inputs; it is not a universal safety guarantee."] },
      { type: "callout", tone: "note", title: "Evidence, not a score", text: "Sieve presents dependency paths, source locations, proof statuses, and diagnostics. It does not replace them with an abstract risk score or claim exhaustive analysis." },
    ],
  },
  {
    slug: "cli-reference",
    title: "CLI reference",
    summary: "A concise map of the shipped commands; use the installed binary's --help output for exact options.",
    section: "Commands",
    reviewed: "2026-12-20",
    sources: ["packages/cli/src/commands.ts", "packages/cli/src/schemas.ts", "CLI --help output", "docs/INSTALLATION_AND_USAGE.md"],
    blocks: [
      { type: "paragraph", text: "The CLI package is @zetilace/sieve and provides sieve and zsieve binaries. The commands below are present in release 1.0.1. Use --help on the installed release when you need its exact option list." },
      { type: "code", language: "bash", code: "npm exec -- sieve --help\nnpm exec -- sieve scan --help" },
      { type: "table", headers: ["Command", "Purpose", "Typical output"], rows: [
        ["scan [dir]", "Build the graph and analyze source usage.", "text, JSON, SARIF, or HTML"],
        ["trace <package>", "Show shortest dependency paths and direct code usages.", "text or JSON"],
        ["unused [dir]", "List UNUSED, PHANTOM, and INDETERMINATE findings.", "text or JSON"],
        ["report [dir]", "Generate a standalone editorial report.", "HTML, JSON, or SARIF"],
        ["intel sync", "Import a user-provided local OSV snapshot to SQLite.", "text or JSON"],
        ["intel status", "Inspect the local Intel cache.", "text or JSON"],
        ["reach [dir]", "Run reachability against a local Intel cache.", "text, JSON, SARIF, or HTML"],
        ["impact <pkg> <from> <to>", "Compare public API surfaces and map affected call sites.", "text, JSON, or HTML"],
      ] },
      { type: "heading", level: 2, id: "common-options", text: "Common options" },
      { type: "list", items: ["--format selects an output format supported by that command.", "--out <path> writes a report to a file; otherwise report content is written to standard output.", "--adapter auto|node|react|next|expo selects a framework adapter where supported.", "--offline marks report output as explicitly offline; Sieve does not upload source code in any mode.", "--fail-on on scan can return exit code 1 for phantom, unused, or reachable findings; its default is none."] },
      { type: "heading", level: 2, id: "scan-options", text: "scan options" },
      { type: "table", headers: ["Option", "Behavior"], rows: [
        ["--format text|json|sarif|html", "Output format; default text."],
        ["--out <path>", "Write rendered output to a file."],
        ["--adapter auto|node|react|next|expo", "Framework adapter; default auto."],
        ["--cache-dir <path>", "Read an existing local Intel cache for reachability enrichment."],
        ["--offline", "Mark the report offline; no network access is performed."],
        ["--fail-on none|phantom|unused|reachable", "Exit 1 when the selected finding exists; default none."],
        ["--no-color", "Disable ANSI color output; color is enabled by default."],
      ] },
      { type: "heading", level: 2, id: "trace-options", text: "trace options" },
      { type: "table", headers: ["Option", "Behavior"], rows: [
        ["--dir <path>", "Repository directory; default ."],
        ["--workspace <name-or-path>", "Restrict output to a workspace."],
        ["--max-paths <1..1000>", "Maximum shortest paths; default 5."],
        ["--format text|json", "Output format; default text."],
        ["--no-color", "Disable ANSI color output."],
      ] },
      { type: "heading", level: 2, id: "unused-options", text: "unused options" },
      { type: "table", headers: ["Option", "Behavior"], rows: [
        ["--include-dev", "Include devDependencies-only findings; default false."],
        ["--format text|json", "Output format; default text."],
        ["--fail-on-unused", "Exit 1 when displayed UNUSED findings exist; default false."],
        ["--no-color", "Disable ANSI color output."],
      ] },
      { type: "heading", level: 2, id: "report-options", text: "report options" },
      { type: "table", headers: ["Option", "Behavior"], rows: [
        ["--out <path>", "Write the report to a file."],
        ["--theme light|dark", "Initial HTML theme; default light."],
        ["--title <text>", "Set an editorial report title."],
        ["--format html|json|sarif", "Output format; default html."],
        ["--adapter auto|node|react|next|expo", "Framework adapter; default auto."],
        ["--cache-dir <path>", "Read an existing local Intel cache for reachability enrichment."],
        ["--offline", "Mark the report as offline."],
      ] },
      { type: "heading", level: 2, id: "intel-options", text: "intel options" },
      { type: "table", headers: ["Command / option", "Behavior"], rows: [
        ["intel sync --from <path>", "Required local OSV JSON snapshot file or directory."],
        ["intel sync --cache-dir <path>", "Local SQLite cache directory; default .sieve."],
        ["intel sync --format text|json", "Output format; default text."],
        ["intel status --cache-dir <path>", "Inspect the local cache; default .sieve."],
        ["intel status --format text|json", "Output format; default text."],
      ] },
      { type: "heading", level: 2, id: "reach-options", text: "reach options" },
      { type: "table", headers: ["Option", "Behavior"], rows: [
        ["--advisory <id>", "Restrict output to one advisory ID."],
        ["--cache-dir <path>", "Local SQLite cache directory; default .sieve."],
        ["--format text|json|sarif|html", "Output format; default text."],
        ["--out <path>", "Write the report to a file."],
        ["--adapter auto|node|react|next|expo", "Framework adapter; default auto."],
        ["--offline", "Mark the run as offline."],
        ["--no-color", "Disable ANSI color output."],
      ] },
      { type: "heading", level: 2, id: "impact-options", text: "impact options" },
      { type: "table", headers: ["Option", "Behavior"], rows: [
        ["--dir <path>", "Consumer repository whose call sites are mapped; default ."],
        ["--format text|json|html", "Output format; default text."],
        ["--out <path>", "Write the report to a file."],
        ["--adapter auto|node|react|next|expo", "Adapter for the report envelope; default auto."],
        ["--offline", "Mark the report as offline."],
        ["--no-color", "Disable ANSI color output."],
      ] },
      { type: "paragraph", text: "impact inputs can be local package directories, .d.ts files, .tgz tarballs, or versions already available offline. The command does not fetch package data from a registry." },
      { type: "heading", level: 2, id: "exit-codes", text: "Exit codes" },
      { type: "table", headers: ["Code", "Meaning"], rows: [
        ["0", "The command completed and any configured finding policy passed."],
        ["1", "The command completed, but a configured finding policy was triggered."],
        ["2", "Input or configuration error, such as invalid arguments or unsupported input."],
        ["3", "Unexpected internal runtime error."],
      ] },
    ],
  },
  {
    slug: "reports",
    title: "Reports",
    summary: "Choose terminal, canonical JSON, SARIF 2.1.0, or a standalone HTML report—and keep schema version separate.",
    section: "Reports",
    reviewed: "2026-12-20",
    sources: ["docs/SCHEMA.md", "docs/INSTALLATION_AND_USAGE.md", "packages/reporter/src/json.ts", "packages/reporter/src/sarif.ts", "packages/reporter/src/html.ts"],
    blocks: [
      { type: "paragraph", text: "scan supports text, JSON, SARIF, and HTML. report creates HTML by default and can also produce JSON or SARIF. A report can be sent to standard output or written with --out." },
      { type: "heading", level: 2, id: "json-schema", text: "JSON schema 1.0.0" },
      { type: "paragraph", text: "The JSON contract has schemaVersion: \"1.0.0\". This is distinct from the current product package release, 1.0.1. Paths in the schema are POSIX-relative to repoRoot; arrays are sorted deterministically. generatedAt is optional and omitted in deterministic snapshot mode." },
      { type: "code", language: "bash", code: "npm exec -- sieve scan . --format json --out .sieve/report.json" },
      { type: "heading", level: 2, id: "sarif", text: "SARIF 2.1.0" },
      { type: "paragraph", text: "SARIF output is designed for code-scanning and CI integrations. PHANTOM maps to an error, UNUSED to a warning, and INDETERMINATE to a note. UNREACHABLE proofs are available in JSON and HTML proof tables rather than being emitted as errors." },
      { type: "code", language: "bash", code: "npm exec -- sieve scan . --format sarif --out sieve.sarif" },
      { type: "heading", level: 2, id: "html", text: "Standalone HTML" },
      { type: "paragraph", text: "The HTML report is self-contained and can be opened or printed to PDF offline. It includes a local light/dark presentation, evidence and diagnostic details, and does not load external fonts, scripts, or CDNs." },
      { type: "code", language: "bash", code: "npm exec -- sieve report . --out sieve-report.html" },
    ],
  },
  {
    slug: "intel",
    title: "Local Intel snapshots",
    summary: "Import an OSV JSON snapshot you provide into a local SQLite cache; Sieve does not retrieve snapshots.",
    section: "Advanced",
    reviewed: "2026-12-20",
    sources: ["docs/INSTALLATION_AND_USAGE.md", "packages/intel/src/importer.ts", "packages/intel/src/store.ts", "packages/cli/src/commands.ts"],
    blocks: [
      { type: "paragraph", text: "The Intel package imports OSV data from a local JSON snapshot file or directory into a SQLite database stored in a local cache directory. Sieve does not download or update OSV snapshots from the network." },
      { type: "heading", level: 2, id: "import-a-snapshot", text: "Import a snapshot" },
      { type: "code", language: "bash", code: "npm exec -- sieve intel sync --from ./osv-snapshot --cache-dir .sieve\nnpm exec -- sieve intel status --cache-dir .sieve" },
      { type: "paragraph", text: "The default cache directory is .sieve. The --from path is required for sync and points to local data. status reports whether the cache is initialized and summarizes imported advisory, affected-entry, and package-metadata counts." },
      { type: "heading", level: 2, id: "use-the-cache", text: "Use the cache" },
      { type: "paragraph", text: "Pass --cache-dir to reach, or to scan/report when you want local reachability enrichment. Cache access does not trigger an advisory download." },
      { type: "code", language: "bash", code: "npm exec -- sieve reach . --cache-dir .sieve --offline" },
      { type: "callout", tone: "caution", title: "Bring your own data", text: "The freshness and coverage of a snapshot depend on the data source and the snapshot you supply. A missing or invalid local cache is an input problem, not a clean vulnerability result." },
    ],
  },
  {
    slug: "reachability",
    title: "Vulnerability reachability",
    summary: "Interpret REACHABLE, UNREACHABLE, and INDETERMINATE proofs within their analyzed boundaries.",
    section: "Advanced",
    reviewed: "2026-12-20",
    sources: ["docs/SPEC.md", "docs/SCHEMA.md", "docs/INSTALLATION_AND_USAGE.md", "packages/reachability/src/analyze.ts"],
    blocks: [
      { type: "paragraph", text: "Reachability connects advisory data from a local Intel cache to a boundary-aware call-graph analysis starting from detected application entry points. It is opt-in and depends on the local snapshot and analyzable source paths." },
      { type: "heading", level: 2, id: "run-reach", text: "Run reachability" },
      { type: "code", language: "bash", code: "npm exec -- sieve reach . --cache-dir .sieve --offline\nnpm exec -- sieve reach . --advisory <advisory-id> --format json --out reachability.json" },
      { type: "heading", level: 2, id: "proof-statuses", text: "Proof statuses" },
      { type: "table", headers: ["Status", "Interpretation"], rows: [
        ["REACHABLE", "An analyzed path connects an entry point to the vulnerable symbol."],
        ["UNREACHABLE", "No path was established within the analyzed boundary and available inputs."],
        ["INDETERMINATE", "The analysis could not safely resolve the relevant path."],
      ] },
      { type: "paragraph", text: "Proofs include a reason and the available call chain. Next.js client/server boundaries are tracked in evidence. An UNREACHABLE result is bounded by detected entry points, supported analysis, and available local Intel data; it is not a guarantee of safety." },
      { type: "callout", tone: "note", title: "Input matters", text: "Import and inspect the local cache with intel sync and intel status first. Sieve does not fetch the OSV snapshot for you." },
    ],
  },
  {
    slug: "impact",
    title: "API change impact",
    summary: "Compare local public declaration surfaces and map supported API changes to consumer call sites.",
    section: "Advanced",
    reviewed: "2026-12-20",
    sources: ["docs/SPEC.md", "docs/SCHEMA.md", "docs/INSTALLATION_AND_USAGE.md", "packages/impact/src/analyze.ts"],
    blocks: [
      { type: "paragraph", text: "impact compares a package's public .d.ts API surface between two inputs and looks for affected call sites in a consumer repository. Inputs can be local package directories, declaration files, tarballs, or versions already available offline; impact analysis does not fetch packages from a registry." },
      { type: "heading", level: 2, id: "compare-versions", text: "Compare two local inputs" },
      { type: "code", language: "bash", code: "npm exec -- sieve impact report-kit ./packages/report-kit-v1 ./packages/report-kit-v2 --dir ." },
      { type: "heading", level: 2, id: "change-kinds", text: "Reported change kinds" },
      { type: "table", headers: ["Kind", "Description"], rows: [
        ["REMOVED", "An exported symbol is absent from the target surface."],
        ["ADDED", "A new exported symbol appears in the target surface."],
        ["SIGNATURE_CHANGED", "An exported symbol's signature changed."],
        ["TYPE_INCOMPATIBLE", "The declaration change is classified as type-incompatible."],
      ] },
      { type: "paragraph", text: "The report can include affected source locations. Mapping depends on the declarations and call sites the analyzer can resolve; an empty mapped set does not establish that no runtime behavior changed." },
    ],
  },
  {
    slug: "mcp",
    title: "MCP server",
    summary: "Connect the optional, separately packaged read-only Sieve tools to an MCP client over stdio.",
    section: "Advanced",
    reviewed: "2026-12-20",
    sources: ["docs/ARCHITECTURE.md", "docs/INSTALLATION_AND_USAGE.md", "packages/mcp/src/index.ts", "packages/mcp/src/server.ts", "packages/mcp/src/workspace.ts"],
    blocks: [
      { type: "paragraph", text: "@zetilace/sieve-mcp is an optional package, isolated from the core CLI dependency closure. It starts a Model Context Protocol server over stdio and exposes read-only analysis tools." },
      { type: "heading", level: 2, id: "install-and-launch", text: "Install and launch" },
      { type: "code", language: "bash", code: "npm install --save-dev @zetilace/sieve-mcp@1.0.1\nnpm exec -- zsieve-mcp --root \"$PWD\"" },
      { type: "paragraph", text: "Set the workspace root with --root <dir>, SIEVE_MCP_ROOT, or the current working directory. MCP is an optional companion and is not required for CLI use." },
      { type: "heading", level: 2, id: "tools", text: "Available tools" },
      { type: "table", headers: ["Tool", "Purpose"], rows: [
        ["sieve_scan", "Graph and package-usage scan."],
        ["sieve_trace", "Shortest dependency paths and direct usages."],
        ["sieve_unused", "UNUSED, PHANTOM, and INDETERMINATE findings."],
        ["sieve_reachability", "Reachability proofs using the local Intel cache."],
        ["sieve_impact", "API change impact and affected call sites."],
      ] },
      { type: "heading", level: 2, id: "workspace-boundary", text: "Workspace boundary" },
      { type: "paragraph", text: "Tool inputs use strict schemas and are read-only. Path inputs are constrained to the configured canonical workspace root; absolute paths, traversal, missing paths, and symlink escapes outside the root are rejected. Tool results are deterministic JSON using schemaVersion 1.0.0." },
      { type: "code", language: "json", label: "Generic MCP client configuration", code: "{\n  \"mcpServers\": {\n    \"sieve\": {\n      \"command\": \"zsieve-mcp\",\n      \"args\": [\"--root\", \"/absolute/path/to/project\"]\n    }\n  }\n}" },
    ],
  },
  {
    slug: "ci",
    title: "Continuous integration",
    summary: "Use deterministic reports and explicit policy flags in CI while keeping source analysis local to the runner.",
    section: "Advanced",
    reviewed: "2026-12-20",
    sources: ["docs/INSTALLATION_AND_USAGE.md", "packages/cli/src/commands.ts", "docs/SCHEMA.md"],
    blocks: [
      { type: "paragraph", text: "Sieve can run on a CI runner against the checkout already present there. It does not upload source code. Package installation may use the registry; the scan itself does not fetch external data." },
      { type: "heading", level: 2, id: "sarif-policy", text: "Write SARIF and set a policy" },
      { type: "code", language: "bash", code: "npm ci\nnpm exec --yes --package=@zetilace/sieve@1.0.1 -- sieve scan . \\\n  --offline --format sarif --out sieve.sarif --fail-on phantom" },
      { type: "heading", level: 2, id: "exit-policy", text: "Exit-code behavior" },
      { type: "paragraph", text: "The scan policy --fail-on accepts none, phantom, unused, or reachable. The default is none. A command that completes but triggers its configured policy exits with code 1; input errors use 2 and unexpected internal errors use 3." },
      { type: "list", items: ["0 — command completed and policy passed.", "1 — command completed and a configured finding policy triggered.", "2 — invalid arguments, missing input, or unsupported input.", "3 — unexpected internal runtime error."] },
      { type: "callout", tone: "note", title: "Choose policy deliberately", text: "Treat INDETERMINATE as uncertainty, not as a clean result. The CLI's fail-on values are specific finding classes; review diagnostics and artifacts alongside the process exit code." },
    ],
  },
  {
    slug: "platforms-troubleshooting",
    title: "Platforms & troubleshooting",
    summary: "Check the runtime, supported lockfiles, package-manager behavior, and the Android/Termux ARM64 fix.",
    section: "Reference",
    reviewed: "2026-12-20",
    sources: ["docs/INSTALLATION_AND_USAGE.md", "README.md", "CHANGELOG.md", "packages/cli/package.json"],
    blocks: [
      { type: "heading", level: 2, id: "runtime-platforms", text: "Runtime and platform notes" },
      { type: "list", items: ["Node.js >=22.18.0 is required to run Sieve.", "npm, pnpm, Yarn, and Bun are supported for installation.", "When Bun installs the package, invoke the CLI with Node.js.", "Android/Termux ARM64 is supported in v1.0.1 through an optional Android-only resolver fallback."] },
      { type: "heading", level: 2, id: "lockfile-errors", text: "Lockfile errors" },
      { type: "paragraph", text: "Sieve supports npm package-lock.json v2/v3, pnpm, Yarn Classic/Berry, and text bun.lock files. Binary bun.lockb is not supported; Sieve reports an explicit input error instead of guessing its contents." },
      { type: "heading", level: 2, id: "first-checks", text: "First checks" },
      { type: "steps", items: [
        { title: "Confirm the runtime", text: "Run node --version and check that it satisfies >=22.18.0." },
        { title: "Check the installed command", text: "Run sieve --version or zsieve --version using your package manager's runner." },
        { title: "Inspect the exact failure", text: "Use the installed command's --help output and keep the full error message; do not infer options from a different release." },
        { title: "Check Android installs", text: "On Termux ARM64 use v1.0.1 or later, not v1.0.0." },
      ] },
      { type: "code", language: "bash", code: "node --version\nnpm exec -- sieve --version\nnode -p '`${process.platform}/${process.arch}`'" },
      { type: "callout", tone: "note", title: "Provide useful diagnostics", text: "For a support report, include Node.js and package-manager versions, OS/CPU, the exact install command, and the complete error output. Remove secrets and private paths first." },
    ],
  },
  {
    slug: "releases",
    title: "Releases",
    summary: "Track package releases without confusing the Sieve version with the JSON report schema.",
    section: "Reference",
    reviewed: "2026-12-20",
    sources: ["CHANGELOG.md", "packages/cli/package.json", "packages/mcp/package.json", "docs/SCHEMA.md"],
    blocks: [
      { type: "heading", level: 2, id: "current-release", text: "Current release: Sieve 1.0.1" },
      { type: "paragraph", text: "The 1.0.1 patch fixes installation on Android/Termux ARM64. The analyzer can use an Android-only optional resolver fallback when the native resolver cannot load. This release does not change the JSON report contract." },
      { type: "heading", level: 2, id: "schema-version", text: "Report schema: 1.0.0" },
      { type: "paragraph", text: "Product/package version 1.0.1 identifies the current CLI and optional MCP release. JSON schemaVersion 1.0.0 identifies the report data contract. Keep these values separate when pinning packages or consuming reports." },
      { type: "table", headers: ["Version", "Summary"], rows: [
        ["Sieve 1.0.1", "Android/Termux ARM64 installation fix; schema remains 1.0.0."],
        ["Sieve 1.0.0", "Production release with CLI, reports, Intel, reachability, API impact, and optional read-only MCP."],
        ["JSON schema 1.0.0", "Current stable report contract; breaking data-contract changes require a schema major version update."],
      ] },
      { type: "paragraph", text: "The complete change history is maintained in the product repository's changelog." },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy and offline behavior",
    summary: "Understand what stays on the machine, what package installation requires, and which actions never fetch Intel data.",
    section: "Reference",
    reviewed: "2026-12-20",
    sources: ["README.md", "docs/INSTALLATION_AND_USAGE.md", "docs/ARCHITECTURE.md"],
    blocks: [
      { type: "heading", level: 2, id: "local-analysis", text: "Analysis stays local" },
      { type: "paragraph", text: "Sieve analyzes repository data on the user's machine or CI runner. It does not upload source code, manifests, lockfiles, reports, or local Intel snapshots. No telemetry or phone-home analytics are collected by Sieve." },
      { type: "heading", level: 2, id: "osv-snapshots", text: "OSV snapshots are user-supplied" },
      { type: "paragraph", text: "Sieve does not download OSV data. You obtain a snapshot separately and provide it as a local JSON file or directory to intel sync; the imported SQLite cache remains local." },
      { type: "heading", level: 2, id: "offline-flag", text: "What --offline means" },
      { type: "paragraph", text: "The --offline option marks a report or run as explicitly offline. Sieve analysis does not make network requests; package installation is separate and may require package-registry access." },
      { type: "heading", level: 2, id: "this-documentation-site", text: "This documentation site" },
      { type: "paragraph", text: "Documentation search filters a local, build-time index in your browser. Search queries and theme preferences are not sent to a hosted search provider; the selected theme is stored only in local browser storage." },
    ],
  },
];

export const navigationGroups = [
  { title: "Start", slugs: ["getting-started", "installation", "first-scan"] },
  { title: "Understand", slugs: ["concepts/usage-statuses", "concepts/dependency-graph", "concepts/evidence-and-limits"] },
  { title: "Commands & reports", slugs: ["cli-reference", "reports"] },
  { title: "Advanced", slugs: ["intel", "reachability", "impact", "mcp", "ci"] },
  { title: "Reference", slugs: ["platforms-troubleshooting", "releases", "privacy"] },
] as const;

export function getDoc(slug: string): DocPage | undefined {
  return docs.find((page) => page.slug === slug);
}

export function getHeadings(page: DocPage) {
  return page.blocks.flatMap((block) =>
    block.type === "heading" ? [{ id: block.id, text: block.text, level: block.level }] : [],
  );
}

export function getSearchIndex() {
  return docs.map((page) => {
    const searchable = page.blocks
      .map((block) => {
        if (block.type === "code") return block.code;
        if (block.type === "paragraph" || block.type === "callout") return block.type === "callout" ? `${block.title}. ${block.text}` : block.text;
        if (block.type === "heading") return block.text;
        if (block.type === "list") return block.items.join(" ");
        if (block.type === "steps") return block.items.map((item) => `${item.title}. ${item.text}`).join(" ");
        if (block.type === "table") return block.rows.flat().join(" ");
        return "";
      })
      .join(" ");
    return {
      title: page.title,
      summary: page.summary,
      section: page.section,
      slug: page.slug,
      text: `${page.title} ${page.summary} ${searchable}`,
      excerpt: searchable.slice(0, 180),
    };
  });
}
