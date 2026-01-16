import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ProjectImage from "@/components/ProjectImage";
import { allProjects, getProjectBySlug, getProjectIndex } from "@/lib/projects";

type PageProps = {
  params: { slug: string };
};

export const generateStaticParams = async () =>
  allProjects.map((project) => ({ slug: project.slug }));

export const generateMetadata = ({ params }: PageProps): Metadata => {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return { title: "Project" };
  }
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: project.coverImage }],
    },
  };
};

export default function ProjectPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return (
      <div className="mx-auto w-full max-w-content px-6 pb-20 pt-12 md:px-10 md:pt-20">
        <p className="text-sm text-black/70">Project not found.</p>
      </div>
    );
  }

  const currentIndex = getProjectIndex(project.slug);
  const previousProject = allProjects[currentIndex - 1];
  const nextProject = allProjects[currentIndex + 1];

  return (
    <div className="mx-auto w-full max-w-content space-y-16 px-6 pb-20 pt-12 md:px-10 md:pt-20">
      <header className="space-y-6">
        <p className="text-xs uppercase tracking-[0.5em] text-black/60">
          {project.subtitle} · {project.year}
        </p>
        <h1 className="font-serif text-4xl md:text-[clamp(3rem,6vw,5.5rem)]">
          {project.title}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-black/70">
          {project.description}
        </p>
        {project.credits ? (
          <p className="text-xs uppercase tracking-widest text-black/60">
            Credits: {project.credits}
          </p>
        ) : null}
      </header>

      <div className="overflow-hidden bg-black/5">
        <Image
          src={project.heroImage ?? project.coverImage}
          alt={`${project.title} hero`}
          width={1600}
          height={1000}
          className="h-full w-full object-cover"
          priority
          sizes="(min-width: 1024px) 90vw, 100vw"
        />
      </div>

      <section className="space-y-12">
        <div className="grid gap-10 md:grid-cols-2">
          {project.images.map((image, index) => {
            const isPair = image.layout === "pair";
            const next = project.images[index + 1];
            const isPairWithNext =
              isPair && next && next.layout === "pair" && index % 2 === 0;

            if (isPairWithNext) {
              return (
                <div key={image.src} className="space-y-10 md:col-span-2">
                  <div className="grid gap-10 md:grid-cols-2">
                    <ProjectImage {...image} />
                    <ProjectImage {...next} />
                  </div>
                </div>
              );
            }

            if (isPair && index % 2 === 1) {
              return null;
            }

            return <ProjectImage key={image.src} {...image} />;
          })}
        </div>
      </section>

      <nav className="flex flex-col gap-6 border-t border-black/10 pt-10 text-sm md:flex-row md:items-center md:justify-between">
        <div>
          {previousProject ? (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="underline-offset-8 transition hover:underline focus-visible:underline"
            >
              Previous: {previousProject.title}
            </Link>
          ) : null}
        </div>
        <div className="text-left md:text-right">
          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="underline-offset-8 transition hover:underline focus-visible:underline"
            >
              Next: {nextProject.title}
            </Link>
          ) : null}
        </div>
      </nav>
    </div>
  );
}
