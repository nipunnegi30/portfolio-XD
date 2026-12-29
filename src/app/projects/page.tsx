import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { ProjectTriangle } from "@/components/ProjectTriangle";
import { Letters } from "@/components/motion/Letters";
import { projects } from "@/content/projects";

export const metadata: Metadata = { title: "Projects", description: "Selected case studies." };

export default function ProjectsPage() {
  return (
    <>
      <main id="main" className="page wrap" style={{ textAlign: "center" }}>
        <h1 className="display"><Letters text="Projects" now /></h1>
        <div style={{ textAlign: "left" }}><ProjectTriangle projects={projects} tagLabel="Project" openLabel="Open" linkLabel="Read the case study" /></div>
      </main>
      <Footer />
    </>
  );
}
