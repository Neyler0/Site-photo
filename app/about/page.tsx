import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Aurel is an editorial photographer focused on quiet, image-led storytelling across architecture and landscapes.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-content space-y-16 px-6 pb-20 pt-12 md:px-10 md:pt-20">
      <section className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-start">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.5em] text-black/60">
            About
          </p>
          <h1 className="font-serif text-4xl md:text-5xl">
            Aurel observes the subtle drama of light and space.
          </h1>
          <p className="text-sm leading-relaxed text-black/70">
            Working between portraiture and the built environment, Aurel
            documents quiet editorial narratives with a restrained palette and
            an emphasis on texture. Each project is shaped by deliberate pacing
            and an image-first approach that lets stillness speak.
          </p>
          <div className="grid gap-6 text-sm text-black/70 md:grid-cols-2">
            <div>
              <h2 className="text-xs uppercase tracking-widest text-black/60">
                Tools
              </h2>
              <ul className="mt-3 space-y-2">
                <li>Sony A6700</li>
                <li>Prime lenses 35mm / 50mm</li>
                <li>Natural light + minimal grip</li>
              </ul>
            </div>
            <div>
              <h2 className="text-xs uppercase tracking-widest text-black/60">
                Focus areas
              </h2>
              <ul className="mt-3 space-y-2">
                <li>Architecture</li>
                <li>Portrait</li>
                <li>Outdoor / Editorial</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="overflow-hidden bg-black/5">
          <Image
            src="/images/projects/silent-studios/02.svg"
            alt="Portrait of Aurel in soft window light."
            width={800}
            height={1000}
            className="h-full w-full object-cover"
            sizes="(min-width: 768px) 40vw, 100vw"
          />
        </div>
      </section>
    </div>
  );
}
