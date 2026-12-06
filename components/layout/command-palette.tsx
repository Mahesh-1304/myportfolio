"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  FileCode2,
  FolderGit2,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
  User,
} from "lucide-react";

import { PROJECTS, SITE_CONFIG } from "@/lib/portfolio-data";

interface CommandAction {
  id: string;
  label: string;
  detail: string;
  group: "Pages" | "Projects" | "Actions";
  icon: React.ReactNode;
  run: () => void;
}

export default function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setActiveIndex(0);
          }
          return next;
        });
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const onOpenEvent = () => {
      setQuery("");
      setActiveIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  const actions = useMemo<CommandAction[]>(() => {
    const pageActions: CommandAction[] = [
      {
        id: "page-home",
        label: "Go to Home",
        detail: "Overview and flagship RAG demo",
        group: "Pages",
        icon: <Home className="h-4 w-4" aria-hidden="true" />,
        run: () => router.push("/"),
      },
      {
        id: "page-projects",
        label: "Go to Projects",
        detail: "All 6 AI, Computer Vision, and BI case studies",
        group: "Pages",
        icon: <FileCode2 className="h-4 w-4" aria-hidden="true" />,
        run: () => router.push("/projects"),
      },
      {
        id: "page-about",
        label: "Go to About",
        detail: "Capabilities, physics tech stack, experience, education",
        group: "Pages",
        icon: <User className="h-4 w-4" aria-hidden="true" />,
        run: () => router.push("/about"),
      },
      {
        id: "page-contact",
        label: "Go to Contact",
        detail: "Send an inquiry or schedule a conversation",
        group: "Pages",
        icon: <Mail className="h-4 w-4" aria-hidden="true" />,
        run: () => router.push("/contact"),
      },
    ];

    const projectActions: CommandAction[] = PROJECTS.map((project) => ({
      id: `project-${project.id}`,
      label: project.title,
      detail: project.subtitle,
      group: "Projects",
      icon: <FolderGit2 className="h-4 w-4" aria-hidden="true" />,
      run: () => router.push(`/projects?study=${project.id}`),
    }));

    const utilityActions: CommandAction[] = [
      {
        id: "action-theme",
        label:
          resolvedTheme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode",
        detail: "Toggle Studio Daylight / Midnight Obsidian palette",
        group: "Actions",
        icon:
          resolvedTheme === "dark" ? (
            <Sun className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4" aria-hidden="true" />
          ),
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        id: "action-copy-email",
        label: copied ? "Email copied to clipboard" : "Copy email address",
        detail: SITE_CONFIG.email,
        group: "Actions",
        icon: copied ? (
          <Check className="h-4 w-4 text-accent" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        ),
        run: () => {
          void navigator.clipboard?.writeText(SITE_CONFIG.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "action-github",
        label: "Open GitHub profile",
        detail: "github.com/Mahesh-1304",
        group: "Actions",
        icon: <FolderGit2 className="h-4 w-4" aria-hidden="true" />,
        run: () =>
          window.open(SITE_CONFIG.github, "_blank", "noopener,noreferrer"),
      },
    ];

    return [...pageActions, ...projectActions, ...utilityActions];
  }, [copied, resolvedTheme, router, setTheme]);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(trimmed) ||
        item.detail.toLowerCase().includes(trimmed) ||
        item.group.toLowerCase().includes(trimmed)
    );
  }, [actions, query]);

  const executeItem = (item: CommandAction) => {
    item.run();
    if (item.id !== "action-copy-email") {
      setOpen(false);
    }
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filtered[activeIndex];
      if (target) executeItem(target);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-24 sm:pt-32"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-foreground/25 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
              <Search className="h-4 w-4 text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to a page, project case study, or action..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="font-mono-tech rounded border border-border px-1.5 py-0.5 text-[11px] text-muted hover:text-foreground"
              >
                Esc
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-muted">
                  No matches found for &ldquo;{query}&rdquo;. Try searching for
                  DocMind, Power BI, or theme.
                </div>
              ) : (
                <ul className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => executeItem(item)}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                            isSelected
                              ? "bg-accent-soft text-foreground"
                              : "text-muted hover:bg-surface-subtle"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={
                                isSelected ? "text-accent" : "text-muted"
                              }
                            >
                              {item.icon}
                            </span>
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {item.label}
                              </p>
                              <p className="text-xs text-muted">
                                {item.detail}
                              </p>
                            </div>
                          </div>
                          <span className="font-mono-tech text-[11px] text-muted">
                            {item.group}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border bg-surface-subtle/60 px-4 py-2 text-xs text-muted">
              <span>Use arrow keys to navigate and Enter to open</span>
              <span className="font-mono-tech">Ctrl + K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
