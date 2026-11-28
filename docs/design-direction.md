# Design direction: the interface first

**Adopted 2026-11-28.** Supersedes the condensed editorial direction (Oswald, warm palette), kept in
`docs/archive/2026-07-27-design-direction-editorial-condensed.md`.

The site sells full-stack work, from the interface to production. So the first screen shows real product
screens Guillaume worked on, and the page proves its own quality instead of claiming it: technical marks, like the
dimensions on a plan, measured live by the visitor's browser.

## Rules

1. **Two faces only.** Schibsted Grotesk (`next/font/google`, self-hosted) for headings and text; Geist Mono
   for small technical labels, dates and the measurement marks. No third family. Faces the anti-slop detector
   flags as overused (Inter, Geist, Mona Sans, Space Grotesk, Plus Jakarta Sans, Instrument Sans, IBM Plex)
   stay out.
2. **Sentence case everywhere.** Copy in `src/i18n/messages/{fr,en}.json` stays in sentence case; CSS never
   uppercases it. No italic accent word in a heading.
3. **Cool palette, one accent.** Blue-grey ground, navy ink, cobalt for links and actions, one technical red
   reserved for the measurement marks. Every colour is a token in `src/styles/tokens.css`; dark mode only
   redefines those tokens (`prefers-color-scheme`). Never a hex in a component.
4. **Depth from overlap, not decoration.** Product screens sit in window frames with a layered shadow tinted
   toward the ground (`--shadow-1`). Cards are flat surfaces with a 1px border and a 3px radius. No gradient
   blobs, no glow.
5. **The signature is measured, never stored.** `src/components/HeroMeasures.tsx` reads the grid width, the
   heading contrast, the primary button height and the LCP of the current visit, then draws them as marks.
   They describe this page, never the client screenshots. The drafting grid belongs to that layer and goes
   when the visitor switches the marks off. Hidden below 900px; without JavaScript nothing is drawn.
6. **One dark band per page at most** (`.band`, `.contact`): it carries the proof of shipped work or the
   contact. It redefines the colour tokens locally instead of hardcoding colours.
7. **Motion is short and quiet.** 160 to 200 ms with `var(--ease-out)`; press scales to 0.97; hover only under
   `@media (hover: hover)`. The hero windows fade and rise once on load. Reduced motion keeps the fades and
   drops the movement.
8. **No cliché sections.** No numbered "how it works in 3 steps", no logo wall, no KPI tiles, no status chips
   with coloured dots.

## Tokens

`src/styles/tokens.css` is the single source of truth: ground (`--bg`, `--bg-raised`, `--surface`), text
(`--ink`, `--ink-2`, `--muted`), structure (`--line`, `--line-strong`), signals (`--accent`, `--redline`),
the dark band (`--band-*`), depth (`--shadow-1`), type (`--font-*`) and rhythm (`--wrap`, `--gutter`,
`--sec-y`, `--narrow`, `--radius`, `--ease-out`).

Measured contrast on the light ground: ink 15.6:1, secondary text 5.4:1, accent 6.6:1, marks 4.7:1. Dark
ground: secondary text 7.4:1, accent 8.4:1, marks 7.7:1.

## Where things live

- `src/app/globals.css`: all component styles, ordered base, nav, buttons, heroes, home hero and marks, band,
  sections, GitHub activity, work, project detail, about, contact, CV, print, touch targets, reduced motion.
- `src/app/[locale]/page.tsx`: the homepage (hero with the product stage, proof band, services, FAQ, call to
  action).
- `src/components/HeroMeasures.tsx`: the live measurement marks and their switch.

## Checks before shipping a visual change

- `npm test`, `npm run build` and `npm run test:e2e` pass.
- The UI sweep (`ui-check.js`) at 375, 768, 1024 and 1440 px, light and dark, reports no overflow, no text
  under AA and no faint button; the overflow sweep from 320 to 1440 px reports nothing.
- The anti-slop detector (`impeccable detect`) reports no anti-pattern on the home, work, case, service,
  contact and about pages.
- Both `/fr` and `/en` render; the phone nav shows logo, menu and language on one line.
- No external font or asset request at runtime.
