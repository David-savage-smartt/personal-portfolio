
export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-border px-6 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            A little about me
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Engineering with purpose.
          </h2>

          <div className="mt-6 max-w-2xl space-y-4 text-base leading-8 text-muted">
            <p>
              I'm a Computer Engineering student who enjoys turning ideas
              into practical software. My experience spans full-stack
              development, applied AI, and automation, with an interest in
              understanding the problem first and choosing the right tools
              to solve it.
            </p>

            <p>
              I value learning by building, working through technical
              challenges, and creating products that are useful beyond
              the code itself.
            </p>
          </div>
        </div>

        <aside className="flex flex-col justify-center rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <p className="text-sm font-medium text-accent">
            How I approach problems
          </p>

          <ul className="mt-6 space-y-5">
            <li className="flex gap-3">
              <span className="text-accent">01.</span>
              <div>
                <h3 className="font-medium">Understand first</h3>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Clarify the problem before choosing a solution.
                </p>
              </div>
            </li>

            <li className="flex gap-3">
              <span className="text-accent">02.</span>
              <div>
                <h3 className="font-medium">Build thoughtfully</h3>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Make practical technical decisions and iterate.
                </p>
              </div>
            </li>

            <li className="flex gap-3">
              <span className="text-accent">03.</span>
              <div>
                <h3 className="font-medium">Keep learning</h3>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Treat challenges as opportunities to improve.
                </p>
              </div>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
