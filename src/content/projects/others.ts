import type { Project } from "./types";

/** A short example that is not on the site. */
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
