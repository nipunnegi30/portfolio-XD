import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { projects } from "@/content/projects";

export const metadata: Metadata = { title: "Projects", description: "Selected case studies." };

export default function ProjectsPage() {
  return (
    <>
      <main id="main" className="page wrap">
        <h1 className="display">Projects</h1>
        <ProjectsExplorer projects={projects.map(({ slug, name, summary, accent, year, domain, role, hero }) => ({ slug, name, summary, accent, year, domain, role, hero }))} />
      </main>
      <Footer />
    </>
  );
}
