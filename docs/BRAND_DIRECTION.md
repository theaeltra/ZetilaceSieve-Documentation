# Brand Direction — Zetilace Sieve Docs

## 1. Intent and status

The supplied **Panduan Identitas & Arsip Perusahaan Zetilace v1.0** is a **reference**, not a rigid website specification. The documentation site should feel recognizably Zetilace while adapting the system for dense technical content, accessibility, and fast navigation.

This brief does not authorize editing the source identity PDF, inventing replacement logos, or copying its pages literally. Use approved logo assets only when they are available in the website project and preserve their proportions and clear space.

## 2. Brand traits to preserve

- Calm, intellectual, architectural, minimalist, warm, and high-craft.
- First-principles clarity and precise technical language.
- Quiet craftsmanship: purposeful interactions and restrained motion.
- Compounding scale: a content system that can grow across releases.
- Open accountability: visible limits, compatibility notes, and uncertainty.

## 3. Visual translation for a docs interface

### Overall direction

Use a warm editorial base with a modern technical-document structure: a narrow reading measure, strong page hierarchy, subtle hairlines, clear code surfaces, and compact metadata. The docs UI should feel more like a well-edited engineering handbook than a marketing landing page.

The landing page may use more expressive editorial composition; reference pages should prioritize readability, findability, and copyable examples.

### Color starting points

| Role | Reference value | Suggested use |
| :--- | :--- | :--- |
| Warm Parchment | `#FAF9F5` | Default light page background |
| Soft Sand | `#F3F0EA` | Secondary surfaces, callouts, and code panels |
| Deep Charcoal | `#191919` | Main text and headings on light surfaces |
| Warm Slate | `#5C5A55` | Secondary text after contrast validation |
| Terracotta | `#D97757` | Active states, links, focus accents, and small highlights |
| Warm Hairline | `#E5E0D8` | Quiet separators and table rules |
| Obsidian Charcoal | `#141413` | Dark theme page background |

Treat these as candidate tokens, not mandatory final values. Validate every text/background pair for WCAG contrast. If a token does not meet contrast requirements, adjust that role's value rather than preserving the exact hex at the expense of readability. Do not rely on color alone to convey status.

### Typography

Preferred direction from the identity reference:

- Display/headline: `Instrument Serif` or `Newsreader`, with Georgia/serif fallbacks.
- UI/body: `Inter` or `Plus Jakarta Sans`, with system sans-serif fallbacks.
- Code/metadata: `JetBrains Mono`, with platform monospace fallbacks.

Use local/self-hosted font files only if licensed, available, and performant. Do not add a remote font CDN. A system-font stack is an acceptable first release fallback.

### Logo and marks

- Use official light/dark logo assets when provided in an approved web-ready format.
- Do not recreate, skew, recolor outside approved variants, add a shadow/glow, or alter logo proportions.
- Do not crop the logo into navigation affordances or use it as repeated decoration.
- If no approved vector/raster asset is available, use a quiet typographic wordmark temporarily and track asset delivery as an open item.

## 4. Interaction character

- Motion should communicate state, not decorate. Keep transitions short and subtle.
- Honor `prefers-reduced-motion` and provide an immediate, usable no-animation state.
- Avoid parallax, auto-rotating content, surprise overlays, noisy gradients, and oversized pill controls.
- Use clear focus indicators, visible active navigation, and helpful empty/error states.
- Make copy-code and search interactions fast, but never hide essential content behind hover.

## 5. Voice and writing

- Precise, direct, calm, and respectful of the reader's time.
- Prefer “Sieve reports…” or “Sieve can verify…” over absolute claims like “Sieve guarantees…”.
- Separate facts, limitations, and recommendations.
- Explain `INDETERMINATE` honestly; do not describe it as a pass or a vulnerability verdict.
- Use short paragraphs, descriptive headings, and tested commands.
- Avoid inflated marketing language, risk scores, alarmist labels, or claims that static analysis is exhaustive.

## 6. Do not do

- Do not treat this reference as a pixel-perfect mandate.
- Do not use drop shadows, neon, glossy gradients, or excessive rounded-pill UI.
- Do not make terracotta the only signal for active/error/success states.
- Do not fetch fonts, icons, scripts, or search indexes from third-party CDNs at runtime.
- Do not introduce a decorative “Z” that could be mistaken for an official logo.
