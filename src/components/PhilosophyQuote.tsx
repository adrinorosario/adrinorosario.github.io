import { AttentionAmbient } from "./ambient/AttentionAmbient";
import { Reveal } from "./Reveal";
import { AnimatedHeadline } from "./AnimatedHeadline";

export const PhilosophyQuote = () => (
  <section className="relative py-32 md:py-40 overflow-hidden">
    <AttentionAmbient side="left" />
    <AttentionAmbient side="right" />
    <div className="relative max-w-4xl mx-auto px-6 md:px-10 text-center">
      <Reveal variant="fade-up">
        <p className="font-mono text-[10px] tracking-[0.5em] text-ink-muted mb-10">
          — PHILOSOPHY
        </p>
      </Reveal>
      <AnimatedHeadline
        as="h2"
        stagger={55}
        className="font-display text-3xl md:text-5xl lg:text-6xl font-light italic leading-[1.15] text-ink"
      >
        “The interesting work lives in the gap between a model that works in a notebook and a system that holds up in production.”
      </AnimatedHeadline>
    </div>
  </section>
);