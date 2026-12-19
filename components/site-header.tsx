import Link from "next/link";
import { getDoc, getSearchIndex, navigationGroups } from "@/content/docs";
import { MobileNavigation } from "@/components/mobile-navigation";
import { SearchDialog } from "@/components/search-dialog";
import { ThemeToggle } from "@/components/theme-toggle";

const mobileGroups = navigationGroups.map((group) => ({
  title: group.title,
  links: group.slugs.flatMap((slug) => {
    const page = getDoc(slug);
    return page ? [{ title: page.title, slug }] : [];
  }),
}));

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" href="/" aria-label="Zetilace Sieve documentation home">
          <span className="brand-mark brand-mark-light" aria-hidden="true" /><span className="brand-mark brand-mark-dark" aria-hidden="true" />
          <span className="wordmark-primary">zetilace</span><span className="wordmark-divider">/</span><span className="wordmark-product">sieve</span>
        </Link>
        <nav className="header-nav" aria-label="Main navigation">
          <Link href="/docs/getting-started">Docs</Link>
          <Link href="/docs/releases">Releases</Link>
          <a href="https://github.com/theaeltra/Zetilace-Sieve">GitHub<span className="external-arrow" aria-hidden="true">↗</span></a>
          <a href="https://www.npmjs.com/package/@zetilace/sieve">npm<span className="external-arrow" aria-hidden="true">↗</span></a>
        </nav>
        <div className="header-tools">
          <span className="release-chip"><span aria-hidden="true" className="release-dot" />v1.0.1</span>
          <SearchDialog items={getSearchIndex()} />
          <ThemeToggle />
          <MobileNavigation groups={mobileGroups} />
        </div>
      </div>
    </header>
  );
}
