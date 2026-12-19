import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner page-width">
        <div><Link className="footer-wordmark" href="/"><span className="brand-mark brand-mark-light" aria-hidden="true" /><span className="brand-mark brand-mark-dark" aria-hidden="true" />Zetilace Sieve</Link><p>From First Logic to Infinite Scale.</p></div>
        <nav aria-label="Footer navigation"><Link href="/docs/getting-started">Documentation</Link><Link href="/docs/releases">Releases</Link><Link href="/docs/privacy">Privacy</Link><a href="https://github.com/theaeltra/Zetilace-Sieve">GitHub <span aria-hidden="true">↗</span></a><a href="https://www.npmjs.com/package/@zetilace/sieve">npm <span aria-hidden="true">↗</span></a></nav>
        <p className="footer-release">Sieve 1.0.1 <span aria-hidden="true">·</span> Schema 1.0.0</p>
      </div>
    </footer>
  );
}
