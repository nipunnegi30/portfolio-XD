# Prompts to run, in order

Work through these one at a time. Give the building prompts to Claude Code and the review prompt to Codex, on the same branch.

## 1. Make it mine (Claude Code)
> Read AGENTS.md. Update src/content/site.ts and src/content/about.ts with the details below. Do not invent anything I have not given you; list what is missing instead. Then run typecheck and build.
>
> Name: … Role: … City: … Email: … LinkedIn: … Behance: … One-line intro: … Bio: … Services: … Work history: …

## 2. Add my first real case study (Claude Code)
> Read AGENTS.md and src/content/projects/types.ts. Create src/content/projects/<slug>.ts from the notes below, using spin.ts as the pattern. Choose only the blocks the story needs. Put my images from the folder I name into public/projects/<slug>/ and write alt text for each. Do not make up research, quotes or numbers: ask me. Add it to index.ts first in the list.
>
> Notes: …

Repeat for each project. When the last real one is in, delete spin.ts and others.ts and remove them from index.ts.

## 3. Real screens (Claude Code)
> Extend the "screens" block so each entry can take a Picture as well as a drawn screen. Update types.ts and Blocks.tsx. Keep the drawn screens working until no project uses them, then delete Screens.tsx.

## 4. Fill the playground (Claude Code)
> Replace the items in src/content/playground.ts with the images in <folder>. Keep about ten. Vary the sizes, keep tilts within 6 degrees, and leave clear space between groups.

## 5. Review (Codex, after each step above)
> Read AGENTS.md. Review the current branch against main. Check: rules in AGENTS.md broken, contrast in both themes, keyboard use, sideways scroll at 390px, images without useful alt text, headings in Flux that contain characters the font lacks, and any claim or number that looks invented. Report problems with file and line. Do not fix them.

## 6. Before launch (Claude Code)
> Check that no project has sample: true, no text still says "Your Name" or "example.com", every link works, and the build passes. List anything I still need to supply.
