# AGENTS.md — portfolio

Personal portfolio of Guillaume Flambard. Bilingual (FR, EN). French browsers get /fr, every other browser gets /en (default and x-default). Statically generated.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · next-intl · Vitest.

## Layout

```
src/app/[locale]/page.tsx    the whole homepage (nav, hero, work, about, contact, footer)
src/app/[locale]/layout.tsx  font wiring (Schibsted Grotesk, Geist Mono)
src/app/globals.css          all component styles
src/components/HeroMeasures.tsx  live measurement marks on the home hero (the signature)
src/styles/tokens.css        design tokens — the single source of truth
src/i18n/                    routing, request config, messages/{fr,en}.json
docs/design-direction.md     the visual rules — READ BEFORE ANY UI CHANGE
docs/archive/                superseded specs; do not implement from them
```

## Rules

- **Read `docs/design-direction.md` before touching anything visual.** Two faces, cool tokens with one accent,
  light and dark, real product screens, no cliché sections. It also lists the pre-ship checks, including the
  anti-slop detector.
- Copy lives in `src/i18n/messages/*.json`, in sentence case. Uppercase is a CSS decision. Any new
  string must be added to **both** `fr.json` and `en.json`.
- Colours and spacing come from `src/styles/tokens.css` — never hardcode a hex in a component.
- No new runtime dependency for a visual effect. Inline SVG + CSS first.

## Commands

```bash
npm run dev     # dev server
npm run build   # production build (must pass before shipping)
npm test        # vitest
```
