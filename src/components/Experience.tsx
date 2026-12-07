
const experiences = [
  {
    type: "PROFESSIONAL EXPERIENCE",
    title: "Software Developer Intern",
    organisation: "SabreCWA",
    period: "6-month SIWES placement",
    description:
      "Worked across web development, database operations, and technical support in a professional environment.",
    highlights: [
      "Developed with React, Flask, and MongoDB.",
      "Worked with user authentication and database queries.",
      "Supported network/server operations and office layout planning.",
    ],
  },
  {
    type: "EDUCATION",
    title: "Computer Engineering",
    organisation: "Covenant University",
    period: "Degree programme",
    description:
      "Built a foundation in computer engineering while developing practical software projects, including KwinGPT.",
    highlights: [
      "Developed a final-year AI-powered study tutor project.",
      "Applied software engineering concepts to practical problems.",
    ],
  },
  {
    type: "ADDITIONAL TRAINING",
    title: "Applied Data Science Lab",
    organisation: "WorldQuant University",
    period: "Modules 1–8 completed",
    description:
      "Completed eight applied data science projects and earned a digital badge.",
    highlights: [
      "Worked through project-based data science exercises.",
      "Applied analytical and programming skills to practical tasks.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-border px-6 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
          My journey
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Experience & education.
        </h2>

        <div className="mt-10 space-y-5">
          {experiences.map((item) => (
            <article
              key={item.title}
              className="grid gap-5 rounded-2xl border border-border bg-surface p-6 sm:p-8 md:grid-cols-[0.8fr_1.2fr] md:gap-10"
            >
              <div>
                <p className="text-xs font-medium tracking-widest text-accent">
                  {item.type}
                </p>

                <h3 className="mt-3 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-1 text-muted">{item.organisation}</p>

                <p className="mt-3 text-sm text-muted">{item.period}</p>
              </div>

              <div>
                <p className="text-sm leading-7 text-muted">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-6"
                    >
                      <span className="text-accent" aria-hidden="true">
                        →
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
