import Link from "next/link";
import { SITE_CONFIG } from "@/lib/portfolio-data";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <p className="font-display text-base font-semibold text-foreground">
            {SITE_CONFIG.name}
          </p>
          <p className="max-w-md text-sm text-muted">
            {SITE_CONFIG.availability}. Based in {SITE_CONFIG.location}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-muted">
          <Link
            href="/projects"
            className="focus-ring rounded transition-colors hover:text-foreground"
          >
            Projects
          </Link>
          <Link
            href="/about"
            className="focus-ring rounded transition-colors hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="focus-ring rounded transition-colors hover:text-foreground"
          >
            Contact
          </Link>
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href="https://docmind-bitu.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded transition-colors hover:text-foreground"
          >
            DocMind Live
          </a>
        </div>
      </div>
    </footer>
  );
}
