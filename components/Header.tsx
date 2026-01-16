import Link from "next/link";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-content items-center justify-between px-6 py-5 md:px-10">
        <Link
          href="/"
          className="text-xs font-semibold tracking-[0.5em] text-black"
        >
          AUREL PHOTO
        </Link>
        <nav className="flex flex-wrap items-center gap-4 text-sm text-black md:gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="underline-offset-8 transition hover:underline focus-visible:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
