import type { Metadata } from "next";
import { readPlayground } from "@/components/playground/files";
import { Playground } from "@/components/playground/Playground";

export const metadata: Metadata = { title: "Playground", description: "Experiments, sketches and leftovers on a board you can rearrange." };

export default async function PlaygroundPage() {
  const files = await readPlayground();
  return <main id="main"><h1 className="sr">Playground</h1><Playground files={files} /></main>;
}
