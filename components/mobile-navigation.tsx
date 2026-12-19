'use client';

import Link from "next/link";
import { useRef } from "react";

type NavGroup = { title: string; links: { title: string; slug: string }[] };

export function MobileNavigation({ groups }: { groups: NavGroup[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function openMenu() {
    triggerRef.current = document.activeElement instanceof HTMLButtonElement ? document.activeElement : null;
    dialogRef.current?.showModal();
  }

  function closeMenu() {
    if (dialogRef.current?.open) dialogRef.current.close();
  }

  return (
    <>
      <button ref={triggerRef} className="icon-button mobile-menu-trigger" type="button" onClick={openMenu} aria-label="Open documentation navigation" aria-haspopup="dialog">
        <svg aria-hidden="true" viewBox="0 0 20 20" width="19" height="19" fill="none"><path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      </button>
      <dialog className="mobile-nav-dialog" ref={dialogRef} aria-labelledby="mobile-nav-title" onClose={() => triggerRef.current?.focus()} onClick={(event) => { if (event.target === dialogRef.current) closeMenu(); }}>
        <div className="mobile-nav-panel">
          <div className="mobile-nav-heading"><div><p className="eyebrow">Zetilace Sieve</p><h2 id="mobile-nav-title">Documentation</h2></div><button className="dialog-close" type="button" onClick={closeMenu} aria-label="Close navigation">Close</button></div>
          <nav aria-label="Documentation navigation">
            {groups.map((group) => (
              <div className="nav-group" key={group.title}>
                <p className="nav-group-title">{group.title}</p>
                <ul>{group.links.map((link) => <li key={link.slug}><Link className="sidebar-link" href={`/docs/${link.slug}`} onClick={closeMenu}>{link.title}</Link></li>)}</ul>
              </div>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
