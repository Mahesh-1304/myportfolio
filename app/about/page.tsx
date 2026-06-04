import  Skills  from "@/components/about/skills";
import Experience from "@/components/about/experience";
import Education from "@/components/about/education";
import { Stack } from "@/components/about/stack";
export default function AboutPage() {
  return (
    <main className="px-6 py-32">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-24">

          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-neutral-500">
            About
          </p>

          <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
            Building premium digital experiences
            through engineering and design.
          </h1>

        </div>

        <div className="space-y-32">

          <Skills />

          <Stack />

          <Experience />

          <Education />

        </div>

      </div>

    </main>
  );
}