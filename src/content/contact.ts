import type { Accent } from "./projects/types";

/** Words on the Contact page. The name, email, phone and links come from site.ts. */
export const contact = {
  reach: "Get in touch",
  online: "Find me online",
  /** Sticky notes. A note is one line of text, or a line and a short list. */
  notes: [
    { accent: "yellow", text: "Hello, tell me what you are working on." },
    { accent: "pink", text: "Good to include", list: ["what you are making", "who it is for", "when you need it"] },
    { accent: "green", text: "Press the email or the number to copy it." },
  ] as { accent: Accent; text: string; list?: string[] }[],
};
