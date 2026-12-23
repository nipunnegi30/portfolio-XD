import type { Metadata } from "next";
import { Playground } from "@/components/Playground";

export const metadata: Metadata = { title: "Playground", description: "Experiments, sketches and leftovers on a board you can rearrange." };

export default function PlaygroundPage() {
  return <main id="main"><h1 className="sr">Playground</h1><Playground /></main>;
}
