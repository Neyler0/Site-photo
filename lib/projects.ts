import projects from "@/content/projects.json";

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
  layout?: "full" | "pair";
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  coverImage: string;
  heroImage?: string;
  description: string;
  tags: string[];
  credits?: string;
  images: ProjectImage[];
};

export const allProjects = projects as Project[];

export const getProjectBySlug = (slug: string) =>
  allProjects.find((project) => project.slug === slug);

export const getProjectIndex = (slug: string) =>
  allProjects.findIndex((project) => project.slug === slug);
