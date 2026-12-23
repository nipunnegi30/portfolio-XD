# Portfolio

Needs Node 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Start with `src/content/site.ts`, then follow `docs/PROMPTS.md`.
`AGENTS.md` holds the design and code rules for Claude Code and Codex.

## Put it on Vercel
1. Push this folder to a new GitHub repository.
2. In Vercel choose Add New, Project, and pick the repository. The default settings are right.
3. Add an environment variable `NEXT_PUBLIC_SITE_URL` with your final address, for example `https://yourname.com`. It is used for the sitemap and link previews.
4. Deploy. Every branch you push then gets its own preview link.

## Fonts
Flux (Ralph Bruens), Inter, DM Mono and Just Me Again Down Here are open fonts, stored in `src/fonts` with their licences in `src/fonts/licenses`.
