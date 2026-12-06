"use client";

import { useState } from "react";
import { Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { GitHubIcon } from "@/components/ui/github-icon";

import { SITE_CONFIG } from "@/lib/portfolio-data";

const INQUIRY_TYPES = [
  "Full-time role",
  "Internship",
  "Freelance project",
  "Collaboration",
] as const;

export default function ContactForm() {
  const [topic, setTopic] = useState<(typeof INQUIRY_TYPES)[number]>(
    "Full-time role"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Enter your name so I know who is reaching out.");
      return;
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address so I can reply.");
      return;
    }

    if (message.trim().length < 10) {
      setError(
        "Add a brief note (at least 10 characters) describing the role or project."
      );
      return;
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `[${topic}] Message from ${name || "Portfolio Visitor"}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
      {/* Left details column */}
      <div className="space-y-8 lg:col-span-5">
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
            Direct channels
          </h2>
          <p className="max-w-[46ch] text-sm leading-relaxed text-muted sm:text-base">
            Available for 2026 graduate roles, applied AI internships, and
            select freelance frontend builds.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          <div className="flex items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
              <div>
                <p className="text-xs text-muted">Email</p>
                <p className="text-sm font-medium text-foreground">
                  {SITE_CONFIG.email}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-foreground/40"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-3">
              <GitHubIcon className="h-4 w-4 text-accent" />
              <div>
                <p className="text-xs text-muted">GitHub</p>
                <p className="text-sm font-medium text-foreground">
                  @Mahesh-1304
                </p>
              </div>
            </div>

            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-foreground/40"
            >
              Open profile
            </a>
          </div>

          <div className="flex items-center gap-3 py-4">
            <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
            <div>
              <p className="text-xs text-muted">Location</p>
              <p className="text-sm font-medium text-foreground">
                {SITE_CONFIG.location}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right interactive form */}
      <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
        {submitted ? (
          <div className="space-y-5 py-8">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground">
              Message prepared
            </h3>
            <p className="max-w-[54ch] text-sm leading-relaxed text-muted sm:text-base">
              Your inquiry details are ready. Open your mail client below to
              deliver it directly, or edit your message to send another note.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={mailtoHref}
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send via email app</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="focus-ring rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/40"
              >
                Edit message
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <fieldset>
              <legend className="block text-sm font-medium text-foreground">
                What are you reaching out about?
              </legend>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {INQUIRY_TYPES.map((item) => {
                  const active = topic === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      aria-pressed={active}
                      className={`focus-ring rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                        active
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-background text-muted hover:text-foreground"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-foreground"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="focus-ring mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-foreground"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="focus-ring mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-foreground"
              >
                Project or role details
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a brief overview of the team, timeline, or problem we would work on together."
                className="focus-ring mt-1.5 w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/70"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-600 dark:text-red-400"
              >
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="text-xs text-muted">
                Typically replies within 24 hours.
              </p>

              <button
                type="submit"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send message</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
