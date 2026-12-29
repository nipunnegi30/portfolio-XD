import type { Picture } from "@/components/ImageSlot";
import type { DoodleName } from "@/components/stickers/Doodle";
import { project1 } from "./projects/project-1";
import type { Accent, Project } from "./projects/types";
import { site } from "./site";

/** Text with small pictures inside it. A part that starts with a full stop sits tight against the one before. */
export type RichPart = string | { doodle: DoodleName } | { picture: Picture };

/** Stands in for a photo until there is one in public/my-photos. See components/home/photos.ts. */
const me: Picture = { alt: `Placeholder for a photo of ${site.fullName}`, art: "avatar" };

export type Featured = {
  title: string;
  date: string;
  summary: string;
  tags: string[];
  /** "ink" is the black folder. */
  tone: Accent | "ink";
  picture: Picture;
  /** Slug of a case study in content/projects. Its picture then comes from the folders in public/projects/<slug>. Leave out until it exists: the link then opens all projects. */
  slug?: string;
};

/** A finished case study: everything but the tags comes from its own file. */
const from = (p: Project, tags: string[]): Featured => ({ title: p.name, date: p.year, summary: p.summary, tags, tone: p.accent, picture: p.hero, slug: p.slug });

const placeholder = (n: number, tone: Featured["tone"]): Featured => ({
  title: `Project ${n}`,
  date: "Add a date",
  summary: "One line about who this helps and what changed for them.",
  tags: ["Industry", "Type of work"],
  tone,
  picture: { alt: `Placeholder for the project ${n} image`, art: "placeholder" },
});

export const home = {
  me,
  hello: "my name is",
  now: `Currently at ${site.company}`,
  status: "Available for thoughtful projects",
  headline: ["I design", { doodle: "smiley" }, "outstanding digital products", { doodle: "star" }, "."] as RichPart[],
  contactLabel: "Contact me",
  /** The two greetings next to the name, left and right. Their photos are home-left and home-right in public/my-photos. */
  bubbles: ["have a nice day!", "Hello my friends"],
  cursorLabel: "You",

  about: {
    note: "about me!",
    greeting: "what's up",
    statement: [
      `I'm ${site.firstName}`, { picture: me }, `a ${site.role.toLowerCase()} in ${site.city} who gets excited`, { doodle: "bolt" },
      "about making complicated things simple", { doodle: "molecule" }, ".",
    ] as RichPart[],
    photos: [
      { caption: "2026", picture: me },
      { caption: "my workspace", picture: { alt: "Placeholder for a photo of the workspace", art: "placeholder" } as Picture },
    ],
    /** Shown in this order, two by two. */
    skills: [
      { accent: "pink", name: "User Research" },
      { accent: "yellow", name: "Interaction Design" },
      { accent: "green", name: "Prototyping" },
      { accent: "blue", name: "Design Systems" },
    ] as { accent: Accent; name: string }[],
  },

  work: {
    note: "explore my work!",
    title: ["Featured", "works"],
    text: "This is a showcase of what happens when curiosity drives the process.",
    linkLabel: "View project",
    fileLabel: "image.jpg",
    /** Order here is the order of the folders. Made for up to four. */
    featured: [from(project1, ["B2B SaaS", "UX design"]), placeholder(2, "yellow"), placeholder(3, "pink")],
  },

  talk: {
    title: "Let's talk",
    text: "I'm most energized by projects where I can dig into complex problems, collaborate with smart people, and ship things that genuinely improve someone's day.",
    /** PLACEHOLDER. */
    comment: "Say what you are open to here, for example contract work, a full-time role or a conversation.",
    button: "Contact",
  },
};
