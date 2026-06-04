const skills = [
  {
    category: "Data Analytics",
    items: [
      "EDA",
      "KPI Reporting",
      "Trend Analysis",
      "Cohort Analysis",
      "A/B Testing",
    ],
  },

  {
    category: "Programming",
    items: [
      "Python",
      "SQL",
      "TypeScript",
      "Problem Solving",
    ],
  },

  {
    category: "Visualization",
    items: [
      "Power BI",
      "Dashboards",
      "Excel",
      "Tableau",
    ],
  },

  {
    category: "AI & ML",
    items: [
      "Machine Learning",
      "NLP",
      "Computer Vision",
      "RAG Systems",
    ],
  },

  {
    category: "Libraries",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "OpenCV",
    ],
  },

  {
    category: "Frontend",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
    ],
  },
];

export default function Skills() {
  return (
    <section>

      <div className="mb-16">

        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-neutral-500">
          Expertise
        </p>

        <h2 className="max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
          Engineering systems across AI,
          analytics, and frontend experiences.
        </h2>

      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        {skills.map((skill) => (

          <div
            key={skill.category}
            className="
              rounded-[2rem]
              border
              border-white/10
              bg-neutral-950
              p-8
            "
          >

            <h3 className="mb-6 text-2xl font-semibold">
              {skill.category}
            </h3>

            <div className="flex flex-wrap gap-3">

              {skill.items.map((item) => (

                <span
                  key={item}
                  className="
                    rounded-full
                    border
                    border-white/10
                    px-4
                    py-2
                    text-sm
                    text-neutral-300
                  "
                >
                  {item}
                </span>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}