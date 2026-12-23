import type { Picture } from "@/components/ImageSlot";
import type { Accent } from "./projects/types";

/** One page: who you are, what you do, how you work, where you have been. */
export const about = {
  portrait: { alt: "Portrait of Your Name", art: "portrait" } as Picture,
  portraitNote: "that's me",
  bio: [
    "Write two or three sentences about what you do and who you do it for. Say it the way you would to someone sitting next to you.",
    "Then add what you are doing now and what you did before. Name the places. People remember names better than adjectives.",
    "Finish with one true thing about you that has nothing to do with work.",
  ],
  services: [
    { name: "Product", accent: "blue", text: "Apps and dashboards, from the first conversation to the final screen.", items: ["User research", "Flows and wireframes", "Interface design", "Prototypes"] },
    { name: "Web", accent: "yellow", text: "Sites that explain one thing well and load quickly.", items: ["Page structure", "Visual design", "Responsive layouts", "Build with developers"] },
    { name: "Systems", accent: "green", text: "Shared parts, so the tenth screen is easier than the first.", items: ["Components", "Colour and type tokens", "Written guidelines"] },
    { name: "Brand", accent: "pink", text: "A name, a mark and a voice that hold together everywhere.", items: ["Logo and type", "Art direction", "Launch material"] },
  ] as { name: string; accent: Accent; text: string; items: string[] }[],
  process: [
    { name: "Look", accent: "blue", text: "I watch how people do it today and write down where it hurts." },
    { name: "Choose", accent: "yellow", text: "We agree on the one problem worth solving first." },
    { name: "Make", accent: "pink", text: "I sketch, prototype and test until the answer feels obvious." },
    { name: "Ship", accent: "green", text: "I hand over working files and stay until it is live." },
  ] as { name: string; accent: Accent; text: string }[],
  history: [
    { place: "Current company", role: "Your role", from: "2025", to: "Now", text: "What you were responsible for, and one thing that changed because of you." },
    { place: "Previous company", role: "Your role", from: "2023", to: "2025", text: "Keep each entry to two sentences." },
    { place: "Your college", role: "Your degree", from: "2019", to: "2023", text: "Mention a project or club if it still matters to you." },
  ],
};
