import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import ThemeToggle from "@/components/ThemeToggle";
import MobileNav from "@/components/MobileNav";


export default function Home() {
  return (
    <main className="flex-1">
      {/* Navigation */}

      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5"
        >
          <a href="#home" className="text-xl font-semibold tracking-tight">
            DI<span className="text-accent">.</span>
          </a>

          {/* Desktop navigation links */}
          <div className="hidden items-center gap-8 text-sm text-muted md:flex">
            <a className="transition-colors hover:text-foreground" href="#work">
              Work
            </a>
            <a className="transition-colors hover:text-foreground" href="#about">
              About
            </a>
            <a className="transition-colors hover:text-foreground" href="#skills">
              Skills
            </a>
            <a className="transition-colors hover:text-foreground" href="#experience">
              Experience
            </a>
            <a className="transition-colors hover:text-foreground" href="#contact">
              Contact
            </a>
          </div>

          {/* Theme toggle and mobile menu */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <MobileNav />
          </div>
        </nav>
      </header>


      {/* Hero */}
      <section
        id="home"
        className="mx-auto flex min-h-[75vh] max-w-6xl flex-col justify-center px-6 py-24"
      >
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-accent">
          Software development · Applied AI
        </p>

        <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          I build software that makes complex things simpler.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
          I'm a computer engineer interested in full-stack development,
          applied AI, and building practical products that solve real
          problems.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Explore my work <span aria-hidden="true">↗</span>
          </a>

          <a
            href="#contact"
            className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-surface"
          >
            Get in touch
          </a>
        </div>

        <p className="mt-16 text-sm text-muted">
          Currently exploring software engineering and AI-powered products.
        </p>
      </section>

      {/* Temporary section anchors */}
      <Projects />

      <About />

      <Skills />

      <Experience />

      <Contact />

      <footer className="border-t border-border px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} · Built with Next.js and TypeScript.</p>
          <a href="#home" className="hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
