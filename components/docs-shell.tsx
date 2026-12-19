import Link from "next/link";
import { docs, getHeadings, type DocPage } from "@/content/docs";
import { ArticleContent } from "@/components/article-content";
import { DocsSidebar } from "@/components/docs-sidebar";
import { TableOfContents } from "@/components/table-of-contents";
import { RouteFocus } from "@/components/route-focus";

export function DocsShell({ page }: { page: DocPage }) {
  const index = docs.findIndex((entry) => entry.slug === page.slug);
  const previous = index > 0 ? docs[index - 1] : undefined;
  const next = index >= 0 && index < docs.length - 1 ? docs[index + 1] : undefined;
  const headings = getHeadings(page);

  return (
    <div className="docs-page">
      <div className="docs-grid">
        <DocsSidebar activeSlug={page.slug} />
        <main className="docs-main" id="main-content">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol><li><Link href="/">Home</Link></li><li aria-hidden="true">/</li><li><Link href="/docs/getting-started">Docs</Link></li><li aria-hidden="true">/</li><li aria-current="page">{page.title}</li></ol>
          </nav>
          <article className="docs-article">
            <div className="article-meta"><span className="article-section">{page.section}</span><span className="meta-divider" aria-hidden="true">/</span><span>Product release 1.0.1</span></div>
            <h1 id="article-title" tabIndex={-1}>{page.title}</h1>
            <p className="article-lead">{page.summary}</p>
            <div className="article-rule" />
            <ArticleContent blocks={page.blocks} />
            <nav className="prev-next" aria-label="Article navigation">
              {previous ? <Link className="prev-next-link previous-link" href={`/docs/${previous.slug}`}><span>← Previous</span><strong>{previous.title}</strong></Link> : <span />}
              {next ? <Link className="prev-next-link next-link" href={`/docs/${next.slug}`}><span>Next →</span><strong>{next.title}</strong></Link> : <span />}
            </nav>
          </article>
        </main>
        <aside className="docs-toc-column"><TableOfContents headings={headings} /></aside>
      </div>
      <RouteFocus />
    </div>
  );
}
