'use client';

import { useState } from "react";

export function CodeBlock({ code, language, label }: { code: string; language: string; label?: string }) {
  const [message, setMessage] = useState("");

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setMessage("Code copied to clipboard.");
    } catch {
      setMessage("Copy unavailable. Select the code and copy it manually.");
    }
  }

  return (
    <div className="code-block">
      <div className="code-toolbar">
        <span>{label ?? language}</span>
        <button className="copy-button" type="button" onClick={copyCode} aria-label={`Copy ${label ?? language} code`}>
          <svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15" fill="none">
            <rect x="5.25" y="2.25" width="8.5" height="10.5" rx="1" stroke="currentColor" strokeWidth="1.3" />
            <path d="M10.75 12.75v1a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h1" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          <span>Copy</span>
        </button>
      </div>
      <pre><code>{code}</code></pre>
      <span className="visually-hidden" role="status" aria-live="polite">{message}</span>
    </div>
  );
}
