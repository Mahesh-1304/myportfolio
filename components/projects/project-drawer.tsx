"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, X } from "lucide-react";
import { GitHubIcon } from "@/components/ui/github-icon";

import type { ProjectItem } from "@/lib/portfolio-data";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-foreground/30 backdrop-blur-sm"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-border bg-surface p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <p className="text-xs font-medium text-accent">
                  {project.category} • {project.year}
                </p>
                <h2
                  id="drawer-project-title"
                  className="font-display mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="focus-ring inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Cover visual */}
            <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-surface-subtle">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            {/* Metrics strip */}
            <dl className="mt-6 grid grid-cols-3 gap-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-border bg-background p-3.5"
                >
                  <dt className="text-xs text-muted">{metric.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Case study sections */}
            <div className="mt-8 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Problem & context
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.problem}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  System architecture
                </h3>
                <ol className="mt-3 space-y-2.5">
                  {project.architecture.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 rounded-xl border border-border bg-background p-3.5 text-sm leading-relaxed text-foreground"
                    >
                      <span className="font-mono-tech mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Outcome
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.impact}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Stack & tooling
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open live deployment</span>
                </a>
              )}

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/40"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Inspect repository</span>
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
