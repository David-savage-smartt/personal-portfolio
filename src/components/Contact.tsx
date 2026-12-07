
const contactLinks = [
  {
    label: "GitHub",
    href: "https://github.com/David-savage-smartt",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/david-oladipupo-63a910294/",
  },
];

export default function Contact() {
  const email = "daeoladips114@gmail.com";

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-border px-6 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
          Get in touch
        </p>

        <div className="mt-4 grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Have a project or opportunity in mind?
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-muted">
              I’m open to connecting with teams, exploring software
              development opportunities, and discussing ideas worth building.
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Send me an email <span className="ml-3">↗</span>
            </a>

            <div className="flex flex-wrap gap-5 text-sm text-muted">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
