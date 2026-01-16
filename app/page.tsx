import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { allProjects } from "@/lib/projects";

export default function HomePage() {
  const [featured] = allProjects;
  return (
    <div className="mx-auto w-full max-w-content space-y-20 px-6 pb-20 pt-12 md:px-10 md:pt-20">
      <section className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.5em] text-black/60">
            Editorial Photography
          </p>
          <h1 className="text-balance font-serif text-4xl leading-tight text-black md:text-[clamp(3rem,5vw,5.5rem)]">
            Aurel crafts calm, timeless visual narratives rooted in light,
            silence, and architectural clarity.
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-black/70">
            Available for portrait, architecture, and outdoor/editorial
            commissions worldwide.
          </p>
          <Link
            href="/projects"
            className="inline-flex text-sm underline-offset-8 transition hover:underline focus-visible:underline"
          >
            View projects
          </Link>
        </div>
        <div className="overflow-hidden bg-black/5">
          <Image
            src={featured?.heroImage ?? featured.coverImage}
            alt={`${featured?.title ?? "Featured"} hero`}
            width={1200}
            height={1400}
            className="h-full w-full object-cover"
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
          />
        </div>
      </section>

      <section className="space-y-10">
        <div className="flex items-center justify-between gap-6">
          <h2 className="font-serif text-2xl md:text-3xl">
            Featured projects
          </h2>
          <Link
            href="/projects"
            className="text-xs uppercase tracking-widest text-black/60 underline-offset-8 transition hover:underline focus-visible:underline"
          >
            All projects
          </Link>
        </div>
        <div className="space-y-10">
          {allProjects.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </section>
    </div>
  );
}
