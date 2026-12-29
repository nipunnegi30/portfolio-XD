import type { Picture } from "@/components/ImageSlot";
import type { ScreenName } from "@/components/Screens";

export type Accent = "blue" | "yellow" | "green" | "pink";

/** A picture of a real screen. Selecting it opens it large. */
export type Shot = Picture & {
  src: string;
  /** Shown under the screen when it is open. */
  caption: string;
  /** A bigger file to open instead of src. */
  large?: string;
  /** Width divided by height. Set it for a wide strip that has to be shown whole. */
  ratio?: number;
};
/** Plain text, or text that starts with a few bold words. */
export type Words = string | { lead: string; text: string };
/** A small label. "on" fills it with the project's colour. */
export type Tag = { text: string; on?: boolean };
export type StoryCard = {
  tag?: Tag;
  title?: string;
  text?: Words;
  /** What was done about it, in a strip along the bottom. */
  then?: string;
  points?: { name: string; text: string }[];
  shot?: Shot;
  /** The one that was chosen, or the one that is live. */
  picked?: boolean;
};

/** Every building block a case study can use. The renderer is components/blocks/Blocks.tsx. */
export type Block =
  | { type: "text"; paragraphs: Words[] }
  | { type: "heading"; title: string; text?: string; small?: boolean }
  /** Numbered steps, each with a screen. "now" frames them in the project's colour. */
  | { type: "steps"; title: string; columns: 3 | 5; now?: boolean; items: { name: string; shot: Shot; tag?: Tag; text?: string }[]; note?: string }
  /** How many people were left after each step, in percent. */
  | { type: "funnel"; title: string; text: string; bars: { name: string; percent: number }[]; note: string }
  /** Two or three next to each other, or one under the other. "plain" leaves out the boxes. */
  | { type: "cards"; columns: 1 | 2 | 3; plain?: boolean; items: StoryCard[]; note?: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "table"; columns: string[]; highlight?: number; rows: { name: string; kind?: string; cells: (string | boolean)[]; /** Leaves this row out of the highlighted column. */ quiet?: boolean }[]; note?: string }
  | { type: "gallery"; caption: string; pictures: Picture[] }
  | { type: "stats"; items: { value: number; suffix?: string; label: string }[]; note?: string }
  | { type: "personas"; intro?: string; people: { name: string; age: number; about: string; tags: string[]; wants: string[]; struggles: string[]; needs: string[] }[] }
  | { type: "flip"; hint: string; cards: { need: string; problem: string; opportunity: string }[] }
  | { type: "callout"; label: string; text: string }
  | { type: "touchpoints"; items: { name: string; title: string; text: string; picture: Picture }[] }
  | { type: "screens"; tabs: { name: string; text: string; screens: { name: string; note: string; screen: ScreenName }[] }[] }
  | { type: "brand"; wordmark: string; typeface: { name: string; styles: string }; main: Swatch[]; states: Swatch[] }
  | { type: "pair"; pictures: [Picture, Picture] }
  | { type: "stages"; before: string; after: string; items: { name: string; before: string; after: string }[] };

export type Swatch = { name: string; hex: string };

export type Section = {
  id: string;
  /** Short name, used in the side outline and the tag above the heading. */
  name: string;
  /** An opening section. It gets no number. */
  opening?: boolean;
  title: string;
  intro?: string;
  blocks: Block[];
};

export type Project = {
  slug: string;
  name: string;
  /** Large heading on the case study page. */
  headline: string;
  summary: string;
  accent: Accent;
  year: string;
  timeline: string;
  domain: string;
  /** Short version of the domain, for the card on the Projects page. */
  tag?: string;
  role: string;
  /** The words for the cover, and the drawing to show while the folders in public/projects/<slug> are empty. */
  hero: Picture;
  /** A link that starts with # goes to a section of this page. */
  links: { label: string; href: string }[];
  /** True shows a "sample content" notice. Remove it once the text and numbers are yours. */
  sample?: boolean;
  sections: Section[];
  closing?: { title: string; name: string; note: string };
};
