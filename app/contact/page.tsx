import type { Metadata } from "next";
import ContactForm from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mahesh regarding AI & Data Science roles, internships, or frontend engineering projects.",
};

export default function ContactPage() {
  return (
    <main className="px-6 pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-7xl space-y-14">
        <header className="max-w-3xl border-b border-border pb-10">
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Let&apos;s build something thoughtful together.
          </h1>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">
            Whether you are hiring for an AI, data analytics, or frontend
            engineering team, or exploring a focused product build, send a note
            below.
          </p>
        </header>

        <ContactForm />
      </div>
    </main>
  );
}
