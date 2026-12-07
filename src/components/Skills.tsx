
const skillGroups = [
  {
    title: "Web development",
    description: "Building responsive user interfaces and web applications.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
    ],
  },
  {
    title: "AI & data",
    description: "Working with language models, data, and analytical tools.",
    skills: [
      "Python",
      "Machine Learning",
      "RAG",
      "LLM Applications",
      "Power BI",
      "Excel",
    ],
  },
  {
    title: "Backend & databases",
    description: "Developing APIs and working with application data.",
    skills: [
      "Flask",
      "REST APIs",
      "MongoDB",
      "Qdrant",
    ],
  },
  {
    title: "Automation & tools",
    description: "Streamlining workflows and managing development projects.",
    skills: [
      "Google Apps Script",
      "Streamlit",
      "Git",
      "GitHub"
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-border px-6 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
          Technical toolkit
        </p>

        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Tools I work with.
          </h2>

          <p className="max-w-md text-sm leading-6 text-muted">
            A growing toolkit shaped by projects, experimentation, and
            hands-on development.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <article
              key={group.title}
              className="rounded-2xl border border-border bg-surface p-6 sm:p-7"
            >
              <p className="text-xs font-medium tracking-widest text-accent">
                {String(index + 1).padStart(2, "0")}
              </p>

              <h3 className="mt-3 text-lg font-semibold">
                {group.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-muted">
                {group.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border px-3 py-1.5 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
