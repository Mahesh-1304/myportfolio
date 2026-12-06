"use client";

import Link from "next/link";
import { motion } from "motion/react";

import ShaderFlow from "../shaders/shader-flow";
import VectorExplorer from "./vector-explorer";
import { SITE_CONFIG } from "@/lib/portfolio-data";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border pt-28 pb-20 lg:pt-36 lg:pb-28">
      <ShaderFlow />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial column */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center lg:col-span-7"
        >
          <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>{SITE_CONFIG.availability}</span>
          </div>

          <h1 className="font-display max-w-2xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[4rem] lg:leading-[1.06]">
            {SITE_CONFIG.tagline}
          </h1>

          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">
            {SITE_CONFIG.bio}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="/projects"
              className="focus-ring inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Explore selected work
            </Link>

            <Link
              href="/contact"
              className="focus-ring inline-flex items-center justify-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/40 hover:bg-surface-subtle"
            >
              Start a conversation
            </Link>
          </div>

          {/* Grounded technical snapshot ledger */}
          <dl className="mt-12 grid max-w-xl grid-cols-2 gap-6 border-t border-border pt-7 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-muted">Discipline</dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                AI, Data & Frontend
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Education</dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                B.Tech AI & DS (2026)
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-xs text-muted">Live Deployment</dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                <a
                  href="https://docmind-bitu.onrender.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring rounded underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  DocMind RAG
                </a>
              </dd>
            </div>
          </dl>
        </motion.div>

        {/* Right interactive vector-space explorer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <VectorExplorer />
        </motion.div>
      </div>
    </section>
  );
}
