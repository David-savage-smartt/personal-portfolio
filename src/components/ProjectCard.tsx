
import Image from "next/image";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-transform duration-200 hover:-translate-y-1">
      {/* Project visual placeholder */}
      {/* Project screenshot */}
        
      <div className="relative aspect-[16/9] overflow-hidden bg-background">
        {project.slug === "kwingpt" ? (
          <Image
            src="/images/projects/kwingpt-dashboard.png"
            alt="KwinGPT dashboard showing the study resource library and PDF upload interface"
            fill
            priority={index === 0}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain object-top"
          />
        ) : project.slug === "sequential-timer" ? (
          <Image
            src="/images/projects/streamlit-sequence.png"
            alt="Sequential Timer web app showing a saved timer sequence"
            fill
            priority={index === 0}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain object-top"
          />
        ) : project.slug === "security-alert" ? (
          <Image
            src="/images/projects/security-alert-logo.png"
            alt="Sequential Timer web app showing a saved timer sequence"
            fill
            priority={index === 0}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain object-top"
          />
        ) : project.slug === "submission-automation" ? (
          <Image
            src="/images/projects/appscript.jpg"
            alt="App Script logo, indicating I used App Script for automation"
            fill
            priority={index === 0}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain object-top"
          />
        ) : (
          <div className="flex h-full items-end p-6">
            <span className="text-5xl font-semibold tracking-tighter text-accent/40">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>


      {/* Project details */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight">
            {project.name}
          </h3>

          <span className="shrink-0 rounded-full border border-border px-2.5 py-1 text-xs text-muted">
            {project.status}
          </span>
        </div>

        <p className="mt-3 flex-1 text-sm leading-7 text-muted">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md bg-background px-2.5 py-1.5 text-xs text-muted"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
