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
            Researcher in training. Engineer by practice.
          </AnimatedHeadline>
        </div>
        <Reveal variant="fade-up" delay={120} className="md:col-span-7 space-y-6 text-[16px] leading-[1.75] text-ink-secondary">
          <p>
            I'm a final-year BCA Honours student at CHRIST University, Bangalore, currently interning at the Centre for Artificial Intelligence at CHRIST. My work sits at the intersection of deep learning systems and empirical research — building models that don't just perform but expose why they perform.
          </p>
          <p>
            My technical foundation spans PyTorch-based deep learning, classical ML on large-scale structured datasets, model efficiency studies, and end-to-end mobile AI deployment. Beyond benchmarks, I pursue open research questions: how local and global representations integrate in visual architectures, and how models handle pragmatic inference in legal text.
          </p>
          <div className="border-l-2 border-accent-systems pl-5 mt-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted mb-2">
              Current conviction
            </p>
            <p className="text-ink leading-relaxed">
              The most honest insight often comes from a carefully designed experiment, not a larger model.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);