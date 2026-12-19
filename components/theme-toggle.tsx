'use client';

import { useLayoutEffect, useSyncExternalStore } from "react";

const THEME_EVENT = "zetilace-theme-change";

function getThemeSnapshot() {
  return document.documentElement.dataset.theme === "dark";
}

function getServerThemeSnapshot() {
  return false;
}

function subscribeToTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
}

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const syncTheme = () => {
      let savedTheme: string | null = null;
      try {
        savedTheme = window.localStorage.getItem("zetilace-theme");
      } catch {
        // Fall back to the system preference when storage is unavailable.
      }
      document.documentElement.dataset.theme = savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : media.matches ? "dark" : "light";
      window.dispatchEvent(new Event(THEME_EVENT));
    };
    syncTheme();
    media.addEventListener("change", syncTheme);
    return () => media.removeEventListener("change", syncTheme);
  }, []);

  function toggleTheme() {
    const nextTheme = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem("zetilace-theme", nextTheme);
    } catch {
      // The visual preference still applies for this page view when storage is unavailable.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button className="icon-button theme-toggle" type="button" onClick={toggleTheme} aria-label={`Use ${isDark ? "light" : "dark"} theme`} aria-pressed={isDark} title={`Use ${isDark ? "light" : "dark"} theme`}>
      {isDark ? (
        <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none"><circle cx="10" cy="10" r="3.25" stroke="currentColor" strokeWidth="1.4" /><path d="M10 1.75v2M10 16.25v2M18.25 10h-2M3.75 10h-2m14.08-5.83-1.42 1.42M5.59 14.41l-1.42 1.42m11.66 0-1.42-1.42M5.59 5.59 4.17 4.17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none"><path d="M16.55 12.15A6.7 6.7 0 0 1 7.85 3.45 6.75 6.75 0 1 0 16.55 12.15Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
      )}
    </button>
  );
}
