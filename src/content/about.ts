import type { IconName } from "@/components/Icon";
import type { GlyphName } from "@/components/stickers/Doodle";
import type { Accent } from "./projects/types";
import { site } from "./site";

/** One page for "about" and "services": who you are, how you think, where you have been, what you offer. */

/** logo: a word in the file name of its logo, in public/company-logos. Its colours are under the same word in globals.css, data-brand. Keep text under 135 characters: two lines on a computer. */
export type Job = { place: string; role: string; logo: string; text: string; from: string; to: string; current?: boolean };

export const about = {
  bio: {
    tag: "Main bio",
    /** The big sentence is shared with the home page: content/home.ts, about.statement. */
    /** PLACEHOLDER. */
    paragraphs: [
      "Placeholder: two or three sentences about what you do and who you do it for. Say it the way you would to someone sitting next to you.",
      "Placeholder: the kinds of teams and products you have worked on, and what stays the same in how you work wherever you are.",
    ],
    /** PLACEHOLDER. Two sticky notes. */
    notes: [
      `Currently I'm at ${site.company} Placeholder: add what you work on there, who uses it, and what you did before.`,
      "When I'm not designing: placeholder for one true thing about you that has nothing to do with work.",
    ],
    photoCaption: "it's me",
  },

  /** DRAFT. Written for you to edit, so check that you agree with it. */
  approach: {
    tag: "How I think",
    pill: "My approach",
    items: [
      { accent: "blue", title: "Ask first, draw second", text: "I start with the problem, not the screen. Who is stuck, where, and why? The clearer the question, the simpler the design that answers it.", note: "questions first!" },
      { accent: "yellow", title: "Work with what is real", text: "Deadlines move, data is patchy and old systems stay. I would rather make something good that ships than something perfect that waits.", note: "messy is normal" },
      { accent: "green", title: "Share it early", text: "Engineers, writers and support teams know things a design file does not. Showing rough work early lets their ideas in while changes are still cheap.", note: "better together" },
      { accent: "pink", title: "Mind the small parts", text: "A clear error message, a saved draft, a button that says what it does. People rarely praise these details, but they notice when one is missing.", note: "details add up" },
    ] as { accent: Accent; title: string; text: string; note: string }[],
  },

  history: {
    tag: "Where I have worked",
    title: "Work experience",
    pill: "My work",
    /** From the owner's resume, shortened. */
    jobs: [
      { place: "Maropost", role: "Product designer", logo: "maropost", text: "I led the billing and subscription redesign. Now I design trial signup and onboarding, and lead design system governance.", from: "Nov 2025", to: "Present", current: true },
      { place: "Farmart", role: "Product designer 1", logo: "farmart", text: "Redesigned the procurement system end to end, and supported a design system that improved design efficiency by 30%.", from: "Aug 2025", to: "Nov 2025" },
      { place: "Per Annum", role: "Product designer", logo: "per annum", text: "Designed the whole platform for this Lendbox brand, from the IFA portal and dashboards to landing pages and a design system.", from: "Jun 2024", to: "Jul 2025" },
      { place: "Upfront Healthcare", role: "UI/UX designer", logo: "upfront", text: "Led a two-way scheduling project to book and move appointments, and designed a real-time dashboard of provider records.", from: "Sep 2023", to: "Jun 2024" },
      { place: "eClerx", role: "UX designer, internship", logo: "eclerx", text: "Led the National Instruments project, ran usability audits for Under Armour UK, and studied competitors for Grab Malaysia.", from: "May 2022", to: "Mar 2023" },
    ] as Job[],
  },

  /** DRAFT. The four services come from the reference. Keep only the ones you offer. */
  services: {
    title: ["What", "I do"],
    text: "Four ways I can help. Pick one, or tell me what is not working and we will find the right place to start.",
    note: "my services",
    items: [
      { accent: "blue", symbol: "gem", name: ["Product", "design"], text: "Apps and dashboards, from the first conversation to the final screen.", includes: ["User flows", "Wireframes", "Interface design", "Clickable prototypes", "Usability checks"] },
      { accent: "yellow", symbol: "globe", name: ["Web", "design"], text: "Sites that explain one thing well and feel right on every screen.", includes: ["Page structure", "Visual design", "Landing pages", "Responsive layouts", "Developer handoff"] },
      { accent: "pink", symbol: "molecule", name: ["Design", "systems"], text: "Shared parts, so the tenth screen is easier to make than the first.", includes: ["Component libraries", "Colour and type tokens", "Usage guidelines", "Design audits", "File structure"] },
      { accent: "green", symbol: "pinwheel", name: ["Creative", "direction"], text: "One clear idea, held together from the first sketch to the launch.", includes: ["Visual direction", "Brand expression", "Art direction", "Tone and voice", "Launch material"] },
    ] as { accent: Accent; symbol: GlyphName; name: string[]; text: string; includes: string[] }[],
  },

  /** The owner's own list, in their order. The resume page shows it too. */
  capabilities: {
    title: ["Core", "capabilities"],
    groups: [
      { accent: "green", name: "Product Thinking & Strategy", skills: ["Product discovery & problem framing", "User research & behavioural insights", "Business & product strategy", "Data-driven decision making", "Product-led growth (PLG)"] },
      { accent: "blue", name: "Experience & Interaction Design", skills: ["Information architecture", "User journeys & task flows", "Interaction design", "Wireframing & prototyping", "Responsive UI design"] },
      { accent: "yellow", name: "AI & Technical Prototyping", skills: ["AI-assisted design workflows", "Rapid prototyping", "AI-powered experience design", "HTML, CSS & JavaScript fundamentals", "Design-to-code workflows"] },
      { accent: "pink", name: "Design Systems & Collaboration", skills: ["Design systems & governance", "Component architecture", "Documentation", "Developer handoff", "Cross-functional collaboration", "Stakeholder management"] },
    ] as { accent: Accent; name: string; skills: string[] }[],
  },

  /** The owner's own questions and answers. */
  faq: {
    title: ["Frequently asked", "questions"],
    cardLabel: "Question",
    items: [
      { accent: "blue", icon: "trio", q: "How do you work with product and engineering?", a: "I bring both in early, while my ideas are still messy and easy to change. Product helps me stay on the right problem, and engineers tell me what will be a pain to build before I get too involved in it. After handover I stick around, because questions always come up." },
      { accent: "green", icon: "check", q: "How do you make difficult design decisions?", a: "I weigh the options, consider their impact on users, business and development and choose what makes the most sense. I'm also open to changing my approach when new insights come in. For me, the thinking behind a decision matters just as much as the final design." },
      { accent: "yellow", icon: "bolt", q: "How do you use AI in your work?", a: "I use AI to explore ideas, summarise long documents and build quick prototypes. It helps me spend more time solving the actual problem. I treat AI outputs as a starting point, refining and validating them before making the final design decisions myself." },
      { accent: "pink", icon: "thumb", q: "How do you handle feedback?", a: "I prefer sharing my work early and staying open to different perspectives. I'd rather get feedback early, learn from it and improve the design than wait until everything feels finished." },
    ] as { accent: Accent; icon: IconName; q: string; a: string }[],
  },
};
