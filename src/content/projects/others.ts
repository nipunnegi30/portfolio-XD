import type { Project } from "./types";

/** Three shorter examples. They show that a case study can use only the blocks it needs. */
export const khata: Project = {
  slug: "khata", name: "Khata", headline: "Khata: a shop ledger you can talk to",
  summary: "Shopkeepers say what they sold. The ledger writes it down.",
  accent: "yellow", year: "2026", timeline: "8 weeks", domain: "Small business", role: "Interface design, prototyping", sample: true,
  hero: { alt: "Drawing of two shop receipts", art: "receipt" }, links: [],
  sections: [
    { id: "problem", name: "The problem", title: "The books get done at midnight", intro: "Small shops record sales after closing, from memory. By then half the day is a guess.", blocks: [
      { type: "stats", items: [{ value: 45, suffix: " min", label: "spent on the books each night" }, { value: 1, suffix: " in 5", label: "sales never written down" }], note: "Diary study with 12 shopkeepers." },
    ] },
    { id: "solution", name: "The solution", title: "Say it once, at the counter", blocks: [
      { type: "list", ordered: true, items: ["Hold one button and say the sale.", "Khata shows what it heard, in large type.", "Fix a mistake by saying it again."] },
      { type: "callout", label: "Design rule", text: "If it needs two hands, it does not belong at the counter." },
    ] },
    { id: "impact", name: "Impact", title: "What changes in a day", blocks: [
      { type: "stages", before: "Notebook", after: "Khata", items: [{ name: "Sale", before: "Remember it for later", after: "Say it as it happens" }, { name: "Mistake", before: "Cross it out and lose track", after: "Say it again" }, { name: "Closing", before: "Rebuild the day from memory", after: "Read the total" }] },
    ] },
  ],
};

export const wayside: Project = {
  slug: "wayside", name: "Wayside", headline: "Wayside: station signs for people in a hurry",
  summary: "A sign system for a rail interchange, tested by asking strangers to catch a train.",
  accent: "pink", year: "2025", timeline: "5 months", domain: "Public transport", role: "Wayfinding, visual design", sample: true,
  hero: { alt: "Drawing of a large direction arrow", art: "arrow" }, links: [],
  sections: [
    { id: "problem", name: "The problem", title: "Forty signs and no answer", intro: "Every sign was correct. Together they were unreadable at walking pace.", blocks: [
      { type: "text", paragraphs: ["We followed people from the entrance to their platform and marked each place they stopped. Almost every stop was in front of a sign."] },
      { type: "gallery", caption: "Site visits", pictures: [{ alt: "Interview with a traveller", art: "interview" }, { alt: "Notes grouped by location", art: "notes" }, { alt: "An existing notice board", art: "wall" }] },
    ] },
    { id: "solution", name: "The solution", title: "One question per sign", blocks: [
      { type: "flip", hint: "Select a card to see the change", cards: [{ need: "At the entrance", problem: "Lists all nine platforms", opportunity: "Only says left or right" }, { need: "On the stairs", problem: "Arrows point at the wall", opportunity: "Arrows are painted on the steps" }] },
      { type: "pair", pictures: [{ alt: "Poster explaining the new signs", art: "poster" }, { alt: "Overhead sign on the street", art: "billboard" }] },
    ] },
  ],
};

export const kindling: Project = {
  slug: "kindling", name: "Kindling", headline: "Kindling: a reading app for late starters",
  summary: "Short, adult stories for people learning to read after thirty.",
  accent: "green", year: "2025", timeline: "10 weeks", domain: "Education", role: "Research, product design", sample: true,
  hero: { alt: "Drawing of an open book", art: "pages" }, links: [],
  sections: [
    { id: "problem", name: "The problem", title: "Every easy book is for children", intro: "Adults who start late are handed stories about talking rabbits. Most stop within a month.", blocks: [
      { type: "personas", people: [
        { name: "Latha", age: 44, about: "Tailor, runs her own shop", tags: ["Learns at night"], wants: ["Read supplier messages", "Help with homework"], struggles: ["Feeling watched", "Childish material"], needs: ["Privacy", "Stories about work and family"] },
        { name: "Imran", age: 36, about: "Driver, often away", tags: ["Offline a lot"], wants: ["Read signs in new cities"], struggles: ["Long lessons", "Losing his place"], needs: ["Five-minute sessions", "Works without signal"] },
      ] },
    ] },
    { id: "solution", name: "The solution", title: "Grown-up stories, one page at a time", blocks: [
      { type: "list", items: ["Stories set in kitchens, buses and offices.", "Any word can be heard aloud by touching it.", "No scores, streaks or cartoon mascots."] },
      { type: "callout", label: "What I learned", text: "Dignity was the feature. Everything else was detail." },
    ] },
  ],
};
