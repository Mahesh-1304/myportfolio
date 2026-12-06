import { CERTIFICATIONS, EDUCATION } from "@/lib/portfolio-data";

export default function Education() {
  return (
    <section aria-labelledby="education-heading">
      <div className="mb-10 max-w-3xl">
        <h2
          id="education-heading"
          className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Education & credentials
        </h2>
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted">
          Academic foundation in Artificial Intelligence and Data Science paired
          with verified analytics and machine learning certifications.
        </p>
      </div>

      <div className="grid gap-10 border-t border-border pt-10 lg:grid-cols-12">
        {/* Degree */}
        <div className="lg:col-span-6">
          {EDUCATION.map((item) => (
            <div key={item.college} className="space-y-3">
              <p className="font-mono-tech text-xs text-accent">{item.period}</p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                {item.degree}
              </h3>
              <p className="text-base font-medium text-foreground/85">
                {item.college}
              </p>
              <p className="max-w-[58ch] text-sm leading-relaxed text-muted sm:text-base">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Certifications ledger */}
        <div className="lg:col-span-6">
          <h3 className="text-sm font-semibold text-foreground">
            Certifications
          </h3>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert.title}
                className="flex items-center justify-between gap-4 py-4"
              >
                <span className="text-sm font-medium text-foreground sm:text-base">
                  {cert.title}
                </span>
                <span className="font-mono-tech shrink-0 text-xs text-muted">
                  {cert.issuer}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
