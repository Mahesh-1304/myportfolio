import Link from "next/link";

import Hero from "@/components/layout/hero";
import Projects from "@/components/projects/projects";
import Skills from "@/components/about/skills";
import { Stack } from "@/components/about/stack";

export default function HomePage() {
  return (
    <main>
      <Hero />

      <Projects compact />

      <section className="border-t border-border py-20 lg:py-28">
        <div className="mx-auto max-w-7xl space-y-20 px-6">
          <Skills />
          <Stack />
        </div>
      </section>

      <section className="border-t border-border bg-surface-subtle/50 py-20 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Interested in working together on AI systems or product interfaces?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Explore my background and academic credentials or reach out directly
              about 2026 engineering opportunities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="focus-ring rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              Start a conversation
            </Link>
            <Link
              href="/about"
              className="focus-ring rounded-full border border-border bg-surface px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/40"
            >
              Read full profile
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
