import type { Project } from "./types";

/** A made-up sample until the real project is decided. Its pictures go in public/projects/project-2. */
export const project2: Project = {
  slug: "project-2", name: "Project 2", headline: "A shop ledger you can talk to",
  summary: "Shopkeepers say what they sold. The ledger writes it down.",
  accent: "yellow", year: "2026", timeline: "8 weeks", domain: "Small business", role: "Interface design, prototyping", sample: true,
  hero: { alt: "Drawing of a shop receipt next to a voice message", art: "receipt" }, links: [],
  sections: [
    { id: "problem", name: "The problem", title: "The books get done at midnight", intro: "Small shops record sales after closing, from memory. By then half the day is a guess.", blocks: [
      { type: "stats", items: [{ value: 45, suffix: " min", label: "spent on the books each night" }, { value: 1, suffix: " in 5", label: "sales never written down" }], note: "Diary study with 12 shopkeepers." },
    ] },
    { id: "solution", name: "The solution", title: "Say it once, at the counter", blocks: [
      { type: "list", ordered: true, items: ["Hold one button and say the sale.", "The app shows what it heard, in large type.", "Fix a mistake by saying it again."] },
      { type: "callout", label: "Design rule", text: "If it needs two hands, it does not belong at the counter." },
    ] },
    { id: "impact", name: "Impact", title: "What changes in a day", blocks: [
      { type: "stages", before: "Notebook", after: "Voice ledger", items: [{ name: "Sale", before: "Remember it for later", after: "Say it as it happens" }, { name: "Mistake", before: "Cross it out and lose track", after: "Say it again" }, { name: "Closing", before: "Rebuild the day from memory", after: "Read the total" }] },
    ] },
  ],
};
