import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Aurel for editorial photography commissions.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-content space-y-12 px-6 pb-20 pt-12 md:px-10 md:pt-20">
      <section className="space-y-6">
        <p className="text-xs uppercase tracking-[0.5em] text-black/60">
          Contact
        </p>
        <h1 className="font-serif text-4xl md:text-5xl">
          Let&apos;s shape the next story.
        </h1>
        <div className="space-y-4 text-sm text-black/70">
          <p>
            Email:{" "}
            <a
              href="mailto:studio@aurelphoto.com"
              className="underline-offset-8 transition hover:underline focus-visible:underline"
            >
              studio@aurelphoto.com
            </a>
          </p>
          <p>
            Instagram:{" "}
            <a
              href="https://instagram.com"
              className="underline-offset-8 transition hover:underline focus-visible:underline"
            >
              @aurelphoto
            </a>
          </p>
        </div>
        <div className="text-sm text-black/70">
          <p className="text-xs uppercase tracking-widest text-black/60">
            Available for
          </p>
          <ul className="mt-3 space-y-2">
            <li>Portrait</li>
            <li>Architecture</li>
            <li>Outdoor / Editorial</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
