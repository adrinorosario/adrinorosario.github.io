import { SectionLabel } from "./SectionLabel";
import { GradientDescentAmbient } from "./ambient/GradientDescentAmbient";
import { Reveal } from "./Reveal";
import { AnimatedHeadline } from "./AnimatedHeadline";

export const AboutBlock = () => (
  <section id="about" className="relative paper-grain py-24 md:py-32 border-y border-border overflow-hidden">
    <GradientDescentAmbient side="left" />
    <GradientDescentAmbient side="right" />
    <div className="relative max-w-6xl mx-auto px-6 md:px-10">
      <Reveal variant="fade-up">
        <SectionLabel number="04">About</SectionLabel>
      </Reveal>
      <div className="grid md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-5">
          <AnimatedHeadline
            as="h2"
            stagger={70}
            className="font-display text-4xl md:text-5xl font-extrabold leading-[1.05] text-ink"
          >
            Engineer first. Researcher when it's earned.
          </AnimatedHeadline>
        </div>
        <Reveal variant="fade-up" delay={120} className="md:col-span-7 space-y-6 text-[16px] leading-[1.75] text-ink-secondary">
          <p>
            I work where machine learning meets the harder reality of running
            it: the queues, the kernels, the GPUs that cost real money, and the
            users who notice 80 milliseconds. My background is a mix of
            systems-level coursework, applied research, and shipping.
          </p>
          <p>
            I am most useful on projects where a research idea has to survive
            contact with production: cutting latency, fitting models into
            memory, designing schedulers that age well, or rewriting the hot
            path so the rest of the team can stop thinking about it.
          </p>
          <div className="border-l-2 border-accent-systems pl-5 mt-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted mb-2">
              Current focus
            </p>
            <p className="text-ink leading-relaxed">
              On-device inference, low-latency LLM serving, and the boring
              infrastructure that makes both possible.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);