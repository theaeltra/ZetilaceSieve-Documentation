import Link from "next/link";
import { DocsSidebar } from "@/components/docs-sidebar";

export default function NotFound() {
  return (
    <div className="docs-page">
      <div className="docs-grid">
        <DocsSidebar />
        <main className="docs-main not-found-main" id="main-content">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li aria-hidden="true">/</li><li>Not found</li></ol></nav>
          <section className="not-found-content">
            <p className="eyebrow">404 · PAGE NOT FOUND</p>
            <h1>This page is not in this edition.</h1>
            <p>The address may be outdated, or the requested documentation has not been published. Search the current Sieve 1.0.1 documentation or return to a known starting point.</p>
            <div className="not-found-actions"><Link className="button button-primary" href="/docs/getting-started">Open Getting started <span aria-hidden="true">→</span></Link><Link className="text-link" href="/">Documentation home</Link></div>
            <p className="not-found-note">Looking for a missing page? <a href="https://github.com/theaeltra/Zetilace-Sieve/issues">Report a documentation issue <span aria-hidden="true">↗</span></a>.</p>
          </section>
        </main>
        <aside className="docs-toc-column" aria-hidden="true" />
      </div>
    </div>
  );
}
