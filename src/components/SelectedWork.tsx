import { SectionLabel } from "./SectionLabel";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";

export const SelectedWork = () => (
  <section id="work" className="py-24 md:py-32">
    <div className="max-w-6xl mx-auto px-6 md:px-10">
      <SectionLabel number="02">Selected Work</SectionLabel>
      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </div>
  </section>
);