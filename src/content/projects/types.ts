import type { Picture } from "@/components/ImageSlot";
import type { ScreenName } from "@/components/Screens";

export type Accent = "blue" | "yellow" | "green" | "pink";

/** Every building block a case study can use. The renderer is components/blocks/Blocks.tsx. */
export type Block =
  | { type: "text"; paragraphs: string[] }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "table"; columns: string[]; highlight?: number; rows: { name: string; kind: string; cells: (string | boolean)[] }[]; note?: string }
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
  role: string;
  hero: Picture;
  links: { label: string; href: string }[];
  /** True shows a "sample content" notice. Remove it once the text and numbers are yours. */
  sample?: boolean;
  sections: Section[];
};
