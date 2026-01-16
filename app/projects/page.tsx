import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { allProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected editorial photography projects by Aurel.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-content space-y-12 px-6 pb-20 pt-12 md:px-10 md:pt-20">
      <header className="space-y-4">
        <p className="text-xs uppercase tracking-[0.5em] text-black/60">
          Projects
        </p>
        <h1 className="font-serif text-4xl md:text-5xl">
          Selected editorial stories.
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-black/70">
          A curated collection of quiet narratives across architecture,
          portrait, and outdoor work.
        </p>
      </header>
      <section className="space-y-12">
        {allProjects.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </section>
    </div>
  );
}
