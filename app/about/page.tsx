import type { Metadata } from "next";

import Skills from "@/components/about/skills";
import Experience from "@/components/about/experience";
import Education from "@/components/about/education";
import { Stack } from "@/components/about/stack";

export const metadata: Metadata = {
  title: "About",
  description:
    "Engineering disciplines, interactive physics tech stack, experience, and academic background in AI & Data Science.",
};

export default function AboutPage() {
  return (
    <main className="px-6 pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-7xl space-y-24">
        <header className="max-w-4xl border-b border-border pb-12">
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Engineering intelligent products from raw data to finished interface.
          </h1>
          <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-muted sm:text-lg">
            I study AI & Data Science at CSMSS Chh. Shahu College of Engineering
            and focus on bridging applied machine learning with clear, responsive
            web software.
          </p>
        </header>

        <Skills />
        <Stack />
        <Experience />
        <Education />
      </div>
    </main>
  );
}
