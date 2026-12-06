import { EXPERIENCES } from "@/lib/portfolio-data";

export default function Experience() {
  return (
    <section aria-labelledby="experience-heading">
      <h2
        id="experience-heading"
        className="font-display mb-8 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
      >
        Experience
      </h2>

      <div className="divide-y divide-border border-y border-border">
        {EXPERIENCES.map((item) => (
          <div
            key={item.role}
            className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-start"
          >
            <div className="md:col-span-3">
              <p className="font-mono-tech text-xs text-muted">{item.period}</p>
              <p className="mt-1 text-sm font-medium text-accent">
                {item.company}
              </p>
            </div>

            <div className="md:col-span-9">
              <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
                {item.role}
              </h3>
              <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-muted sm:text-base">
                {item.summary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
