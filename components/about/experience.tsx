const experiences = [
  {
    role: "Frontend Developer",
    company: "Freelance",
    period: "2024 — Present",
  },

  {
    role: "Data Analytics Projects",
    company: "Self-Driven",
    period: "2023 — Present",
  },
];

export default function Experience() {
  return (
    <section>

      <h2 className="mb-10 text-3xl font-semibold">
        Experience
      </h2>

      <div className="space-y-6">

        {experiences.map((item) => (

          <div
            key={item.role}
            className="
              rounded-2xl
              border
              border-white/10
              bg-neutral-950
              p-8
            "
          >

            <div className="flex flex-col justify-between gap-4 md:flex-row">

              <div>
                <h3 className="text-2xl font-medium">
                  {item.role}
                </h3>

                <p className="mt-2 text-neutral-400">
                  {item.company}
                </p>
              </div>

              <p className="text-neutral-500">
                {item.period}
              </p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}