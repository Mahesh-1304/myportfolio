"use client";

import Image from "next/image";
import { Suspense, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/github-icon";

import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/lib/portfolio-data";
import RagSimulator from "./rag-simulator";
import ProjectDrawer from "./project-drawer";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & RAG",
  "Computer Vision",
  "Data & BI",
];

function StudyParamSync({
  onSelectStudy,
}: {
  onSelectStudy: (project: ProjectItem) => void;
}) {
  const searchParams = useSearchParams();
  const studyId = searchParams.get("study");

  useEffect(() => {
    if (!studyId) return;
    const match = PROJECTS.find((item) => item.id === studyId);
    if (match) onSelectStudy(match);
  }, [onSelectStudy, studyId]);

  return null;
}

export default function Projects({
  compact = false,
}: {
  compact?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const onOpenStudy = (event: Event) => {
      const custom = event as CustomEvent<{ id?: string }>;
      const id = custom.detail?.id;
      if (!id) return;
      const match = PROJECTS.find((item) => item.id === id);
      if (match) setSelectedProject(match);
    };

    window.addEventListener("open-project-study", onOpenStudy);
    return () => window.removeEventListener("open-project-study", onOpenStudy);
  }, []);

  const handleCloseDrawer = () => {
    setSelectedProject(null);
    if (typeof window !== "undefined" && window.location.search.includes("study=")) {
      router.replace(pathname, { scroll: false });
    }
  };

  const featured = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];

  const listProjects = useMemo(() => {
    const remaining = PROJECTS.filter((p) => p.id !== featured.id);
    if (activeCategory === "All") return remaining;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory, featured.id]);

  return (
    <section className={compact ? "py-20 lg:py-28" : "pt-28 pb-20 lg:pt-36 lg:pb-28"}>
      <Suspense fallback={null}>
        <StudyParamSync onSelectStudy={setSelectedProject} />
      </Suspense>
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-10 md:flex-row md:items-end">
          <div>
            {compact ? (
              <h2 className="font-display max-w-2xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Selected engineering work across AI systems, vision, and analytics.
              </h2>
            ) : (
              <h1 className="font-display max-w-2xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Selected engineering work across AI systems, vision, and analytics.
              </h1>
            )}
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted">
              Every project pairs a concrete problem statement with an end-to-end
              technical pipeline. Select any entry to inspect its architecture.
            </p>
          </div>

          {/* Category filter */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-border bg-surface p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`focus-ring rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? "bg-foreground text-background"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Spotlight (shown when All is active) */}
        {activeCategory === "All" && (
          <div className="mt-10 grid grid-cols-1 gap-8 rounded-3xl border border-border bg-surface-subtle/40 p-6 sm:p-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="rounded-full bg-accent-soft px-3 py-1 font-medium text-accent">
                    Flagship deployment
                  </span>
                  <span>{featured.year}</span>
                  <span>{featured.role}</span>
                </div>

                <h3 className="font-display mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-1 text-base font-medium text-muted">
                  {featured.subtitle}
                </p>

                <p className="mt-5 max-w-[58ch] text-sm leading-relaxed text-muted sm:text-base">
                  {featured.summary}
                </p>

                <dl className="mt-6 grid grid-cols-3 gap-3">
                  {featured.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-border bg-surface p-3"
                    >
                      <dt className="text-[11px] text-muted">{metric.label}</dt>
                      <dd className="mt-1 text-xs font-semibold text-foreground sm:text-sm">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(featured)}
                  className="focus-ring rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
                >
                  Inspect architecture
                </button>

                {featured.live && (
                  <a
                    href={featured.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/40"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live app</span>
                  </a>
                )}

                <a
                  href={featured.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>Code</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <RagSimulator />
            </div>
          </div>
        )}

        {/* Architectural Project Index (non-card-kit editorial rows) */}
        <div className="mt-10 divide-y divide-border border-y border-border">
          {listProjects.map((project) => (
            <article
              key={project.id}
              className="group grid grid-cols-1 items-center gap-6 py-7 transition-colors hover:bg-surface/60 lg:grid-cols-12 lg:px-4"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-surface-subtle lg:col-span-3">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 280px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Description */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="font-medium text-accent">
                    {project.category}
                  </span>
                  <span>{project.year}</span>
                  <span>{project.role}</span>
                </div>

                <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-foreground">
                  {project.title}
                </h3>

                <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 lg:col-span-3 lg:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="focus-ring rounded-full bg-surface-subtle px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
                >
                  Case study
                </button>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source code on GitHub`}
                  className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-foreground/40 hover:text-foreground"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={handleCloseDrawer}
      />
    </section>
  );
}
