import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

import "./globals.css";

import Providers from "@/components/layout/providers";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import CommandPalette from "@/components/layout/command-palette";

export const metadata: Metadata = {
  title: {
    default: "Mahesh — AI & Data Science Engineer",
    template: "%s | Mahesh",
  },
  description:
    "Portfolio of Mahesh, B.Tech AI & Data Science student building production RAG systems, computer vision models, analytics dashboards, and modern React interfaces.",
  keywords: [
    "Mahesh",
    "AI Engineer",
    "Data Science",
    "Frontend Developer",
    "Next.js Portfolio",
    "RAG Systems",
    "Power BI",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-accent selection:text-accent-foreground">
        <Providers>
          <a
            href="#main-content"
            className="focus-ring sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground"
          >
            Skip to main content
          </a>
          <Nav />
          <CommandPalette />
          <div id="main-content" className="relative flex min-h-screen flex-col">
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
