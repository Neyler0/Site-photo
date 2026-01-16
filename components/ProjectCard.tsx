import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  title: string;
  subtitle: string;
  year: string;
  coverImage: string;
  slug: string;
};

export default function ProjectCard({
  title,
  subtitle,
  year,
  coverImage,
  slug,
}: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="group grid gap-6 border-b border-black/10 pb-10 md:grid-cols-[1.1fr_0.9fr] md:items-center"
    >
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-widest text-black/60">
          {subtitle} · {year}
        </p>
        <h3 className="text-3xl font-serif text-black md:text-4xl">
          {title}
        </h3>
      </div>
      <div className="overflow-hidden bg-black/5">
        <Image
          src={coverImage}
          alt={`${title} cover`}
          width={900}
          height={600}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
          sizes="(min-width: 768px) 40vw, 100vw"
        />
      </div>
    </Link>
  );
}
