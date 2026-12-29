import type { Accent } from "./projects/types";

/** Everything personal lives here. Change this file first. */
export const site = {
  /** Shown huge on the home page. Flux only has A-Z, 0-9, comma, full stop, hyphen and @. */
  displayName: "Mishthi",
  firstName: "Mishthi",
  fullName: "Mishthi Negi",
  role: "Product designer",
  /** On the browser tab of the home page and on the loading screen. */
  tagline: "Product Designer Portfolio",
  company: "Maropost Inc.",
  city: "Chandigarh",
  /** The clock on the home page shows the time here. */
  timeZone: "Asia/Kolkata",
  email: "mishthinegi018@gmail.com",
  /**
   * Shown to everyone: the PH button, the Contact page, the footer and the resume page. Empty hides it in all of them.
   * CHECK BEFORE PUBLISHING: written as the owner gave it, with 9 digits after +91. Indian mobile numbers have 10.
   */
  phone: "+91-740148636",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Portfolio of Mishthi Negi, a product designer who works on apps, services and brands.",
  intro: "I design apps and services for people who have better things to do than learn new software.",
  /**
   * Paste the link to your resume here, for example a Google Drive link. For a PDF of your own, put resume.pdf in /public and write "/resume.pdf".
   * Every Resume link on the site then opens it in a new tab. While this is empty, they open the resume page with its placeholders in a new tab.
   */
  resume: "",
  /** Shown on the Contact page, in the footer and on the resume page. The logos are the original ones, in public/logos. */
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mishthinegi18/", logo: "/logos/linkedin.svg", accent: "blue" },
    { label: "Behance", href: "https://www.behance.net/mishthinegi18", logo: "/logos/behance.svg", accent: "yellow" },
  ] as { label: string; href: string; logo: string; accent: Accent }[],
};

/** Every page has its own colour in the bar: blue, yellow, green, pink, violet or orange. */
export const nav = [
  { href: "/", newTab: false, label: "Home", icon: "home", accent: "blue" },
  { href: "/about", newTab: false, label: "About me", icon: "smile", accent: "yellow" },
  { href: "/projects", newTab: false, label: "Projects", icon: "trio", accent: "green" },
  { href: "/playground", newTab: false, label: "Playground", icon: "pinwheel", accent: "pink" },
  { href: site.resume || "/resume", newTab: true, label: "Resume", icon: "resume", accent: "violet" },
  { href: "/contact", newTab: false, label: "Contact", icon: "love", accent: "orange" },
] as const;
