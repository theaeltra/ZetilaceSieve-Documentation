import Link from "next/link";
import { docs } from "@/content/docs";

const pathways = [
  { number: "01", name: "Graph", detail: "Direct and transitive paths, cycles, and duplicate versions." },
  { number: "02", name: "Source evidence", detail: "Usage records with file locations, adapter context, and limits." },
  { number: "03", name: "Reachability", detail: "Optional vulnerability proofs from a local OSV snapshot." },
  { number: "04", name: "API impact", detail: "Declaration changes mapped to affected call sites where found." },
];

const capabilities = [
  { index: "A", title: "Dependency graph", text: "Understand how manifests and lockfiles connect workspaces to resolved package paths." },
  { index: "B", title: "Source usage", text: "Distinguish declared, used, phantom, and uncertain dependencies with inspectable evidence." },
  { index: "C", title: "Local Intel", text: "Import the OSV snapshot you provide into a local SQLite cache—no snapshot download." },
  { index: "D", title: "Optional MCP", text: "Expose a separate set of read-only analysis tools to an MCP client over stdio." },
];

export default function Home() {
  const gettingStarted = docs.find((page) => page.slug === "getting-started");
  const installation = docs.find((page) => page.slug === "installation");

  return (
    <main id="main-content" className="home-page">
      <section className="hero-section page-width" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span className="release-dot" aria-hidden="true" />Dependency intelligence · Sieve v1.0.1</p>
          <h1 id="hero-title">From declared packages<br /><em>to proven reachability.</em></h1>
          <p className="hero-lead">A local-first tool for understanding JavaScript and TypeScript dependency graphs, source usage, and the paths that matter.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/docs/getting-started">Start with the docs <span aria-hidden="true">↗</span></Link>
            <Link className="button button-secondary" href="/docs/installation">Installation guide <span aria-hidden="true">→</span></Link>
          </div>
          <p className="hero-footnote">Node.js ≥22.18.0 <span aria-hidden="true">·</span> TypeScript & JavaScript <span aria-hidden="true">·</span> Local analysis</p>
        </div>
        <div className="hero-structure" aria-label="Sieve analysis path: graph, evidence, reachability, and impact">
          <div className="structure-topline"><span>ANALYSIS PATH</span><span>01 — 04</span></div>
          <ol>
            {pathways.map((item, index) => <li key={item.number} className={index === 0 ? "structure-step is-current" : "structure-step"}><span className="step-number">{item.number}</span><div><strong>{item.name}</strong><p>{item.detail}</p></div><span className="step-mark" aria-hidden="true">{index < pathways.length - 1 ? "↘" : "·"}</span></li>)}
          </ol>
          <div className="structure-foot"><span>Proof-oriented output</span><span>Uncertainty stays visible</span></div>
        </div>
      </section>

      <section className="release-band" aria-label="Current release and schema version">
        <div className="page-width release-band-inner"><div><span className="eyebrow">CURRENT RELEASE</span><strong>Sieve 1.0.1</strong><span>Android / Termux ARM64 installation fix</span></div><div><span className="eyebrow">REPORT CONTRACT</span><strong>Schema 1.0.0</strong><span>Separate from the product version</span></div><a href="https://github.com/theaeltra/Zetilace-Sieve/releases/tag/v1.0.1">Release notes <span aria-hidden="true">↗</span></a></div>
      </section>

      <section className="pathway-section page-width" aria-labelledby="pathway-title">
        <div className="section-heading"><p className="eyebrow">A METHOD, NOT A SCORE</p><h2 id="pathway-title">Make the dependency picture legible.</h2><p>Move from package declarations to evidence you can inspect. Sieve reports what it can establish and keeps unresolved behavior explicit.</p></div>
        <div className="capability-grid">{capabilities.map((item) => <article className="capability-card" key={item.index}><span className="card-index">{item.index}</span><h3>{item.title}</h3><p>{item.text}</p><span className="card-rule" aria-hidden="true" /></article>)}</div>
      </section>

      <section className="limits-band">
        <div className="page-width limits-layout"><div><p className="eyebrow">BUILT FOR ACCOUNTABILITY</p><h2>When the code is dynamic,<br /><em>the answer can be uncertain.</em></h2></div><div className="limits-copy"><p>Dynamic imports, unresolved specifiers, and opaque native behavior can limit static analysis. Sieve can mark those cases <code>INDETERMINATE</code> rather than guessing that a package is unused or safe.</p><Link className="text-link" href="/docs/concepts/evidence-and-limits">Read about evidence and limits <span aria-hidden="true">→</span></Link></div></div>
      </section>

      <section className="privacy-section page-width" aria-labelledby="privacy-title">
        <div className="privacy-mark" aria-hidden="true">01</div>
        <div><p className="eyebrow">LOCAL BY DEFAULT</p><h2 id="privacy-title">Your source stays with you.</h2><p>Sieve does not upload source code. OSV snapshots are supplied locally by you; the analyzer does not retrieve them from a network.</p><Link className="text-link" href="/docs/privacy">Privacy and offline behavior <span aria-hidden="true">→</span></Link></div>
        <div className="privacy-facts"><p><span>01</span> Local repository analysis</p><p><span>02</span> User-provided Intel data</p><p><span>03</span> No telemetry from Sieve</p></div>
      </section>

      <section className="start-panel page-width" aria-labelledby="start-title">
        <div><p className="eyebrow">THE FIRST USEFUL STEP</p><h2 id="start-title">Begin with one scan.</h2><p>{gettingStarted?.summary}</p></div>
        <div className="start-panel-actions"><Link className="button button-primary" href="/docs/first-scan">Run your first scan <span aria-hidden="true">→</span></Link><Link className="text-link" href="/docs/cli-reference">Explore the CLI reference <span aria-hidden="true">→</span></Link><p>{installation?.summary}</p></div>
      </section>
    </main>
  );
}
