import { DISCIPLINES } from "@/lib/portfolio-data";

export default function Skills() {
  return (
    <section aria-labelledby="disciplines-heading">
      <div className="mb-12 max-w-3xl">
        <h2
          id="disciplines-heading"
          className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
        >
          Engineering across AI systems, analytics, and frontend craft.
        </h2>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
          Combining statistical rigor with full-stack product execution so models
          and insights ship as usable software.
        </p>
      </div>

      <div className="grid gap-10 border-t border-border pt-10 md:grid-cols-3 md:gap-8">
        {DISCIPLINES.map((discipline) => (
          <div key={discipline.title} className="flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-foreground">
                {discipline.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {discipline.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {discipline.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
