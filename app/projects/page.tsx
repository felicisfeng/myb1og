import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects and quiet experiments.",
};

const projects = [
  {
    name: "myb1og",
    description: "A bilingual notebook shaped by whitespace, numbered writing, and calm typography.",
    year: "2026",
  },
  {
    name: "Field Notes",
    description: "Small experiments around tools, reading systems, and the craft of keeping attention.",
    year: "ongoing",
  },
];

export default function ProjectsPage() {
  return (
    <div className="pb-12 pt-20 sm:pt-28">
      <header className="mb-20 max-w-2xl">
        <p className="mb-6 text-sm tracking-[0.18em] text-paper-soft dark:text-night-soft">PROJECTS</p>
        <h1 className="text-4xl font-normal leading-tight text-paper-ink sm:text-5xl dark:text-night-ink">
          一些缓慢生长的小作品。
        </h1>
      </header>
      <div className="space-y-14">
        {projects.map((project, index) => (
          <article key={project.name} className="grid gap-5 border-t border-paper-line pt-8 sm:grid-cols-[5rem_1fr_7rem] dark:border-night-line">
            <span className="text-sm text-paper-soft dark:text-night-soft">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2 className="text-2xl font-normal text-paper-ink dark:text-night-ink">{project.name}</h2>
              <p className="mt-4 max-w-measure leading-8 text-paper-soft dark:text-night-soft">{project.description}</p>
            </div>
            <p className="text-sm text-paper-soft dark:text-night-soft sm:text-right">{project.year}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
