import { SectionLabel } from "./SectionLabel";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";
import { ActivationHeatmapAmbient } from "./ambient/ActivationHeatmapAmbient";
import { Reveal } from "./Reveal";
import { AnimatedHeadline } from "./AnimatedHeadline";

export const SelectedWork = () => (
  <section id="work" className="relative py-24 md:py-32 overflow-hidden">
    <ActivationHeatmapAmbient side="left" />
    <ActivationHeatmapAmbient side="right" />
    <div className="relative max-w-6xl mx-auto px-6 md:px-10">
      <Reveal variant="bbox" className="inline-block w-full">
        <SectionLabel number="02">Selected Work</SectionLabel>
      </Reveal>
      <AnimatedHeadline
        as="h2"
        className="sr-only"
        stagger={50}
      >
        Selected Work
      </AnimatedHeadline>
      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        {projects.map((p, i) => (
          <Reveal
            key={p.slug}
            variant="bbox"
            delay={i * 90}
          >
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);