import { khata, kindling, wayside } from "./others";
import { spin } from "./spin";
import type { Project } from "./types";

/** Order here is the order on the site. Delete a project by removing it from this list. */
export const projects: Project[] = [spin, khata, wayside, kindling];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) => projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
