import { project1 } from "./project-1";
import { project2 } from "./project-2";
import { project3 } from "./project-3";
import type { Project } from "./types";

/**
 * Order here is the order on the site. Delete a project by removing it from this list.
 * The Projects page is laid out for three: two on top, one in the middle below.
 * Two samples are kept but not shown: "spin" in spin.ts, a pattern for a long case study, and "kindling" in others.ts.
 */
export const projects: Project[] = [project1, project2, project3];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) => projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
