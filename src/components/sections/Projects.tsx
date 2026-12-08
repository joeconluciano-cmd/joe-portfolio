import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/content";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { ProjectVisual } from "./ProjectVisual";
import { OpenChatButton } from "@/components/chat/OpenChatButton";

function ProjectCard({ project }: { project: Project }) {
  const soon = project.status === "soon";
  // Featured, "wide" and "coming soon" cards span the full row.
  const wide = project.featured || project.wide || soon;

  return (
    <TiltCard className="h-full rounded-[1.75rem]">
      <article
        className={`glass flex h-full flex-col gap-6 rounded-[1.75rem] p-5 sm:p-6 ${wide ? "lg:grid lg:grid-cols-2 lg:items-center lg:gap-10 lg:p-8" : ""}`}
      >
        <div className={wide ? "flex min-h-56 lg:order-2 lg:min-h-72" : "flex h-48"}>
          <ProjectVisual kind={project.visual} />
        </div>

        <div className="flex flex-1 flex-col">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className={`font-bold tracking-tight ${wide ? "text-3xl" : "text-2xl"}`}>{project.title}</h3>
            {soon && (
              <span className="relative overflow-hidden rounded-full border border-[var(--gold)] px-3 py-1 text-xs font-semibold text-gold">
                Coming soon
                <span className="shimmer absolute inset-0" aria-hidden="true" />
              </span>
            )}
          </div>
          <p className="mt-3 leading-relaxed text-pretty text-muted">{project.summary}</p>

          {(project.problem || project.solution) && (
            <dl className="mt-5 space-y-3 border-l-2 border-[var(--glow)] pl-4 text-[0.95rem]">
              {project.problem && (
                <div>
                  <dt className="font-semibold">The problem</dt>
                  <dd className="text-muted">{project.problem}</dd>
                </div>
              )}
              {project.solution && (
                <div>
                  <dt className="font-semibold">What I built</dt>
                  <dd className="text-muted">{project.solution}</dd>
                </div>
              )}
            </dl>
          )}

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
            {project.tags.map((t) => (
              <li key={t} className="rounded-full bg-fg/[0.07] px-3 py-1 text-xs font-semibold">
                {t}
              </li>
            ))}
          </ul>

          {(project.live || project.repo || project.opensChat) && (
            <div className="mt-auto flex flex-wrap gap-5 pt-6">
              {project.opensChat && <OpenChatButton />}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-1.5 font-semibold text-link"
                >
                  Visit live site<span className="sr-only"> for {project.title} (opens in a new tab)</span>
                  <ArrowUpRight className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-link"
                >
                  <GithubIcon className="size-4" />
                  View source<span className="sr-only"> for {project.title} (opens in a new tab)</span>
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </TiltCard>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="projects"
          title="Things I've built"
          lead="Each one started with a real problem, most of them from the help desk."
        />
        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 2) * 0.08} className={p.featured || p.wide || p.status === "soon" ? "md:col-span-2" : ""}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
