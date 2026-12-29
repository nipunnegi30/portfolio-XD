import type { Project } from "./types";

/** A made-up sample until the real project is decided. Its pictures go in public/projects/project-3. */
export const project3: Project = {
  slug: "project-3", name: "Project 3", headline: "Station signs for people in a hurry",
  summary: "A sign system for a rail interchange, tested by asking strangers to catch a train.",
  accent: "pink", year: "2025", timeline: "5 months", domain: "Public transport", role: "Wayfinding, visual design", sample: true,
  hero: { alt: "Drawing of a station sign with a large arrow", art: "arrow" }, links: [],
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
