import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600"],
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Aurel Photo — Editorial Photography Portfolio",
    template: "%s — Aurel Photo",
  },
  description:
    "Aurel is a minimalist editorial photographer focused on calm, image-first storytelling in architecture and landscape.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Aurel Photo — Editorial Photography Portfolio",
    description:
      "Minimalist editorial photography portfolio featuring calm, image-first storytelling.",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-black/10">
          <div className="mx-auto flex w-full max-w-content flex-col gap-2 px-6 py-8 text-xs text-black/60 md:px-10">
            <span>© {new Date().getFullYear()} Aurel Photo.</span>
            <span>Available worldwide for editorial assignments.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
