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
            systems-level coursework, applied research, and the slow craft of
            actually shipping models people use.
          </p>
          <p>
            My current research interests sit in three places that overlap more
            than they look: <strong className="text-ink">efficient
            inference and deployment</strong> of large models under real-world
            constraints; <strong className="text-ink">agentic and RAG
            systems</strong>, and the failure modes that show up only once
            reasoning meets retrieval; and <strong className="text-ink">computer
            vision for scientific data</strong>, where benchmark accuracy and
            field robustness diverge in interesting ways.
          </p>
          <div className="border-l-2 border-accent-systems pl-5 mt-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted mb-2">
              What's next
            </p>
            <p className="text-ink leading-relaxed">
              Pursuing a <strong>PhD in applied ML at a UK university</strong>{" "}
              (2025/26 entry) on efficient and trustworthy deployment of large
              models. In the near term, looking for a{" "}
              <strong>research internship</strong> at a frontier lab where the
              question is harder than the codebase.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);