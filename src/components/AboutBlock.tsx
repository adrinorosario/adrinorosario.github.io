import { SectionLabel } from "./SectionLabel";

export const AboutBlock = () => (
  <section id="about" className="paper-grain py-24 md:py-32 border-y border-border">
    <div className="max-w-6xl mx-auto px-6 md:px-10">
      <SectionLabel number="04">About</SectionLabel>
      <div className="grid md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-5">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold leading-[1.05] text-ink">
            Engineer first.
            <br />
            Researcher when
            <br />
            <span className="italic font-light">it's earned.</span>
          </h2>
        </div>
        <div className="md:col-span-7 space-y-6 text-[16px] leading-[1.75] text-ink-secondary">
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
        </div>
      </div>
    </div>
  </section>
);