const education = [
  {
    college:
      "CSMSS Chh. Shahu College of Engineering",

    degree:
      "B.Tech in Artificial Intelligence & Data Science",

    period:
      "2022 — 2026",

    description:
      "Focused on machine learning, analytics, NLP, computer vision, and data-driven product systems.",
  },
];

const certifications = [
  "Microsoft Data Analytics Using Power BI",
  "SQL (HackerRank)",
  "Machine Learning – NPTEL",
  "Data Analytics with Python – NPTEL",
];

export default function Education() {
  return (
    <section>

      <div className="mb-16">

        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-neutral-500">
          Education
        </p>

        <h2 className="max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
          Academic foundation focused on
          AI systems and data analytics.
        </h2>

      </div>

      <div className="grid gap-8 lg:grid-cols-2">

        {/* EDUCATION */}
        <div
          className="
            rounded-[2rem]
            border
            border-white/10
            bg-neutral-950
            p-8
          "
        >

          {education.map((item) => (

            <div key={item.college}>

              <h3 className="text-2xl font-semibold">
                {item.degree}
              </h3>

              <p className="mt-3 text-neutral-400">
                {item.college}
              </p>

              <p className="mt-2 text-sm text-neutral-500">
                {item.period}
              </p>

              <p className="mt-6 leading-relaxed text-neutral-300">
                {item.description}
              </p>

            </div>

          ))}

        </div>

        {/* CERTIFICATIONS */}
        <div
          className="
            rounded-[2rem]
            border
            border-white/10
            bg-neutral-950
            p-8
          "
        >

          <h3 className="mb-8 text-2xl font-semibold">
            Certifications
          </h3>

          <div className="space-y-4">

            {certifications.map((cert) => (

              <div
                key={cert}
                className="
                  rounded-2xl
                  border
                  border-white/10
                  px-5
                  py-4
                  text-neutral-300
                "
              >
                {cert}
              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}