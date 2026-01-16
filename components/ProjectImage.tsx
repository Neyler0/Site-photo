import Image from "next/image";

type ProjectImageProps = {
  src: string;
  alt: string;
  caption?: string;
  layout?: "full" | "pair";
};

export default function ProjectImage({
  src,
  alt,
  caption,
  layout = "full",
}: ProjectImageProps) {
  return (
    <figure
      className={
        layout === "pair"
          ? "space-y-3 md:space-y-4"
          : "col-span-full space-y-3 md:space-y-4"
      }
    >
      <div className="overflow-hidden bg-black/5">
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={1000}
          className="h-full w-full object-cover"
          sizes={
            layout === "pair"
              ? "(min-width: 1024px) 48vw, 100vw"
              : "(min-width: 1024px) 90vw, 100vw"
          }
        />
      </div>
      {caption ? (
        <figcaption className="text-xs text-black/60">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
