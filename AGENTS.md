# Portfolio: rules for coding agents

Claude Code reads this through `CLAUDE.md`; Codex reads it directly. Follow it before your own preferences.

## What this is
A designer's portfolio built like a design tool: a grid canvas, selection frames, a layers panel, sticky notes.
Stack: Next.js (App Router), React, TypeScript, plain CSS. No UI kit, no animation library, no database. Hosted on Vercel.

## Commands
- `npm run dev` starts http://localhost:3000
- `npm run typecheck` and `npm run build` must both pass before you call anything done

## Where things live
| Change | File |
|---|---|
| Name, email, city, links, resume, navigation | `src/content/site.ts` |
| Bio, services, process, work history | `src/content/about.ts` |
| Playground items | `src/content/playground.ts` |
| Project order, add or remove a project | `src/content/projects/index.ts` |
| One case study | `src/content/projects/<name>.ts` |
| Allowed case study blocks | `src/content/projects/types.ts` |
| How blocks are drawn | `src/components/blocks/Blocks.tsx` |
| Colours, type sizes, spacing, themes | `src/app/globals.css` |

Content never goes in components. If text appears on screen, it comes from `src/content` unless it is a button or a heading that belongs to the layout.

## Pages
`/`, `/about` (about and services together, labelled "About me"), `/projects`, `/projects/[slug]`, `/playground`, `/contact`.
There is no journal and no separate services page. Do not add them unless asked.

## Colour
- Use the variables in `globals.css`. Never write a hex value in a component. The two exceptions are `Art.tsx` and `Screens.tsx`, which are drawings.
- Accents: blue `#36c5f0`, yellow `#ecb22e`, green `#2fbc81`, pink `#e01e5a`. Each has a pastel `-tint`.
- Set `data-accent="blue|yellow|green|pink"` on a wrapper, then use `--accent`, `--tint` and `--on-accent` inside it. Each project has one accent.
- Accents are fills, never text colour. Blue, yellow and green fail contrast as text on white.
- Text on blue, yellow and green is dark. Text on pink is white. `--on-accent` handles this.
- Tints keep the same colour in dark mode, so text on a tint is always `--ink`.

## Themes
- `data-theme` on `<html>` is `light` or `dark`. A script in `layout.tsx` sets it before first paint: saved choice first, then the system setting.
- Check every visual change in both themes.

## Type
| Role | Class | Font |
|---|---|---|
| Page name | `.display`, 150 / 120 / 72 px | Flux |
| Big section or project name | `.title`, 120 / 80 / 56 px | Flux |
| Headings | `.h3` `.h4` `.h5` | Inter, optical size 32 (this is Inter Display) |
| Body | default, `.lead` | Inter |
| Navigation, frame tags | `.mono` | DM Mono |
| Margin notes only | `.hand` | Just Me Again Down Here |

- **Flux only contains A-Z, a-z, 0-9, comma, full stop, hyphen, @ and space.** No apostrophe, question mark, exclamation mark, ampersand, colon, percent or accented letters. Missing characters silently switch font. Reword the heading or use `.h3`.
- Long or full-sentence headings use Inter, not Flux.
- Fonts are self-hosted from `src/fonts`. Keep the licence files next to them.

## Look and behaviour
- Square corners, 1px lines, flat colour. No shadows, gradients or blur.
- A selection frame (`Frame`) means "this is the thing being looked at". Use it once or twice per page.
- Motion answers an action: flip, open, drag, switch. No scroll-triggered fade-ins. The one exception is the stat count-up.
- Everything draggable also works with arrow keys. Every animation respects `prefers-reduced-motion`.
- Breakpoints: 810px and 1200px. No sideways scroll at 390px.
- Prefer server components. Add `"use client"` only for interaction.

## Case studies
- A project is data: `sections`, each with `blocks`. Block types: text, list, table, gallery, stats, personas, flip, callout, touchpoints, screens, brand, pair, stages.
- Use the blocks the story needs. A short case study with three sections is fine (see `khata`).
- Pictures: `{ alt, art }` shows a drawing; add `src: "/projects/<slug>/<file>.jpg"` to show a real photo. `alt` is always required.
- Real interface screens: extend the `screens` block to accept a `Picture`, rather than drawing new ones in `Screens.tsx`.
- **Never invent research, quotes, numbers or results.** If a number is missing, ask. `sample: true` shows a warning on the page; remove it only when the owner confirms the content is real.

## Working together
- One branch per task, one agent per branch. Do not edit files another open branch is changing.
- Finish with: what changed, which pages you checked, which themes and widths, anything left open.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
