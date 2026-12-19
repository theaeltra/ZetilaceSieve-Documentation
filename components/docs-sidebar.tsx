import Link from "next/link";
import { getDoc, navigationGroups } from "@/content/docs";

export function DocsSidebar({ activeSlug }: { activeSlug?: string }) {
  return (
    <aside className="docs-sidebar" aria-label="Documentation sidebar">
      <nav aria-label="Documentation sections">
        {navigationGroups.map((group) => (
          <div className="nav-group" key={group.title}>
            <p className="nav-group-title">{group.title}</p>
            <ul>
              {group.slugs.map((slug) => {
                const page = getDoc(slug);
                if (!page) return null;
                const active = slug === activeSlug;
                return <li key={slug}><Link href={`/docs/${slug}`} className={active ? "sidebar-link is-active" : "sidebar-link"} aria-current={active ? "page" : undefined}>{page.title}</Link></li>;
              })}
            </ul>
          </div>
        ))}
        <p className="sidebar-version">CURRENT RELEASE <strong>1.0.1</strong></p>
      </nav>
    </aside>
  );
}
