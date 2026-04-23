import { SectionLabel } from "./SectionLabel";
import { LatentSpaceAmbient } from "./ambient/LatentSpaceAmbient";
import { Reveal } from "./Reveal";
import { AnimatedHeadline } from "./AnimatedHeadline";

export const InsightsTeaser = () => (
  <section className="relative paper-grain py-24 md:py-32 border-y border-border overflow-hidden">
    <LatentSpaceAmbient side="left" />
    <LatentSpaceAmbient side="right" />
    <div className="relative max-w-6xl mx-auto px-6 md:px-10">
      <Reveal variant="fade-up">
        <SectionLabel number="06">Writing</SectionLabel>
      </Reveal>
      <div className="flex flex-col items-start gap-6 max-w-2xl">
        <AnimatedHeadline
          as="h2"
          stagger={70}
          className="font-display text-5xl md:text-7xl font-extrabold leading-[1.05] text-ink"
        >
          Coming soon.
        </AnimatedHeadline>
        <Reveal variant="fade-up" delay={120}>
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-accent-ai inline-flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-accent-ai animate-node-glow" />
            Essays in draft
          </p>
        </Reveal>
        <Reveal variant="fade-up" delay={200}>
          <p className="text-base md:text-lg text-ink-secondary leading-[1.7]">
            Notes on deep learning experiments, computer vision architectures, and the empirical
            questions that drive the work — currently being written.
          </p>
        </Reveal>
      </div>
    </div>
  </section>
);