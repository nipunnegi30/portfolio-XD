/** Everything personal lives here. Change this file first. */
export const site = {
  /** Shown huge on the home page. Flux only has A-Z, 0-9, comma, full stop, hyphen and @. */
  displayName: "Your name",
  fullName: "Your Name",
  role: "Product designer",
  city: "Your city",
  email: "hello@example.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Portfolio of Your Name, a product designer who works on apps, services and brands.",
  intro: "I design apps and services for people who have better things to do than learn new software.",
  /** Put resume.pdf in /public, then set this to "/resume.pdf". Empty hides every resume link. */
  resume: "",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
  ],
};

export const nav = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/about", label: "About me", icon: "person" },
  { href: "/projects", label: "Projects", icon: "layers" },
  { href: "/playground", label: "Playground", icon: "shapes" },
  { href: "/contact", label: "Contact", icon: "mail" },
] as const;
