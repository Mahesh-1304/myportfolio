import type { Metadata } from "next";
import Projects from "@/components/projects/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies across Retrieval-Augmented Generation, Computer Vision, and Business Intelligence dashboards.",
};

export default function ProjectsPage() {
  return (
    <main>
      <Projects />
    </main>
  );
}
