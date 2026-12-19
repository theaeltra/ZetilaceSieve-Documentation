'use client';

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type KeyboardEvent as ReactKeyboardEvent } from "react";

type SearchItem = { title: string; summary: string; section: string; slug: string; text: string; excerpt: string };

function normalize(value: string) {
  return value.toLocaleLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
}

function subscribeToPlatform() {
  return () => {};
}

function isApplePlatform() {
  return /Mac|iPhone|iPad|iPod/i.test(navigator.platform);
}

function matchedExcerpt(text: string, query: string, fallback: string) {
  const term = normalize(query).trim().split(/\s+/).find(Boolean);
  if (!term) return fallback;
  const position = normalize(text).indexOf(term);
  if (position < 0) return fallback;
  const start = Math.max(0, position - 48);
  const end = Math.min(text.length, start + 140);
  return `${start > 0 ? "…" : ""}${text.slice(start, end)}${end < text.length ? "…" : ""}`;
}

export function SearchDialog({ items }: { items: SearchItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLElement>(null);
  const isApple = useSyncExternalStore(subscribeToPlatform, isApplePlatform, () => false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return items
      .map((item) => {
        const title = normalize(item.title);
        const searchable = normalize(item.text);
        const matches = terms.every((term) => searchable.includes(term));
        const score = (title.includes(terms[0]) ? 4 : 0) + (title.startsWith(terms[0]) ? 3 : 0);
        return { item, matches, score };
      })
      .filter((entry) => entry.matches)
      .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
      .slice(0, 8)
      .map((entry) => entry.item);
  }, [items, query]);

  const openSearch = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    setSelected(0);
    dialog.showModal();
    setOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const closeSearch = useCallback(() => {
    if (dialogRef.current?.open) dialogRef.current.close();
  }, []);

  useEffect(() => {
    function onShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialogRef.current?.open) closeSearch();
        else openSearch();
      }
    }
    document.addEventListener("keydown", onShortcut);
    return () => document.removeEventListener("keydown", onShortcut);
  }, [closeSearch, openSearch]);

  function onInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" && results.length) {
      event.preventDefault();
      setSelected((value) => (value + 1) % results.length);
    } else if (event.key === "ArrowUp" && results.length) {
      event.preventDefault();
      setSelected((value) => (value - 1 + results.length) % results.length);
    } else if (event.key === "Enter" && results.length) {
      event.preventDefault();
      document.getElementById(`search-result-${selected}`)?.click();
    }
  }

  return (
    <>
      <button className="search-trigger" type="button" onClick={openSearch} aria-haspopup="dialog" aria-label="Search documentation">
        <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none"><circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.5" /><path d="m12.5 12.5 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        <span>Search docs</span><kbd suppressHydrationWarning>{isApple ? "⌘ K" : "Ctrl K"}</kbd>
      </button>
      <dialog
        className="search-dialog"
        ref={dialogRef}
        aria-label="Search documentation"
        onCancel={(event) => { event.preventDefault(); closeSearch(); }}
        onClose={() => {
          setOpen(false);
          triggerRef.current?.focus();
        }}
        onClick={(event) => { if (event.target === dialogRef.current) closeSearch(); }}
      >
        <div className="search-panel">
          <div className="search-input-row">
            <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.5" /><path d="m12.5 12.5 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            <input ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setSelected(0); }} onKeyDown={onInputKeyDown} placeholder="Search the documentation…" aria-label="Search query" aria-controls="search-results" aria-activedescendant={query && results.length ? `search-result-${selected}` : undefined} />
            {query && <button className="clear-search" type="button" onClick={() => { setQuery(""); setSelected(0); inputRef.current?.focus(); }} aria-label="Clear search">×</button>}
            <button className="dialog-close" type="button" onClick={closeSearch} aria-label="Close search">Esc</button>
          </div>
          <div className="search-results" id="search-results" aria-label="Search results">
            {!query.trim() ? (
              <div className="search-empty"><p className="eyebrow">A local index</p><p>Search titles, concepts, commands, and report terms.</p><span>Try “installation”, “INDETERMINATE”, or “--fail-on”.</span><div className="search-popular"><Link href="/docs/getting-started" onClick={closeSearch}>Getting started</Link><Link href="/docs/cli-reference" onClick={closeSearch}>CLI reference</Link><Link href="/docs/concepts/usage-statuses" onClick={closeSearch}>Usage statuses</Link></div></div>
            ) : results.length ? (
              <ul>
                {results.map((result, index) => (
                  <li key={result.slug}>
                    <Link id={`search-result-${index}`} href={`/docs/${result.slug}`} onClick={closeSearch} className={index === selected ? "search-result is-selected" : "search-result"}>
                      <span className="search-result-top"><strong>{result.title}</strong><small>{result.section}</small></span>
                      <span>{result.summary}</span>
                      <span className="search-excerpt">{matchedExcerpt(result.text, query, result.excerpt)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="search-empty"><p>No results for “{query}”.</p><span>Try a shorter phrase or search for a command name.</span><div className="search-popular"><Link href="/docs/getting-started" onClick={closeSearch}>Getting started</Link><Link href="/docs/installation" onClick={closeSearch}>Installation</Link><Link href="/docs/reports" onClick={closeSearch}>Reports</Link></div></div>
            )}
          </div>
          <div className="search-dialog-footer"><span>↑ ↓ to navigate</span><span>Enter to open</span><span>Esc to close</span></div>
          <span className="visually-hidden" role="status" aria-live="polite">{open && query.trim() ? `${results.length} ${results.length === 1 ? "result" : "results"} found.` : ""}</span>
        </div>
      </dialog>
    </>
  );
}
