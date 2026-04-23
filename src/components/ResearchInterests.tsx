import { SectionLabel } from "./SectionLabel";
import { AnimatedHeadline } from "./AnimatedHeadline";
import { Reveal } from "./Reveal";
import { ActivationHeatmapAmbient } from "./ambient/ActivationHeatmapAmbient";

interface Topic {
  title: string;
  body: string;
  question: string;
}

const topics: Topic[] = [
  {
    title: "Efficient Inference & Deployment",
    body:
      "Compressing and accelerating large models so they survive real-world latency, memory, and energy budgets. The interesting work lives in the gap between benchmark accuracy and the moment a model has to answer in 40 milliseconds on hardware someone actually owns.",
    question:
      "The question I keep returning to: what is the smallest model that still earns its place in the loop?",
  },
  {
    title: "Agentic & RAG Systems",
    body:
      "Retrieval-augmented generation, multi-step reasoning, and tool-use in LLM agents. I am most interested in characterising the failure surface — where pipelines silently degrade, where retrieval and reasoning interact badly, and how to make these systems honest about their own uncertainty.",
    question:
      "The question I keep returning to: when an agent is wrong, can it tell us before we find out?",
  },
  {
    title: "Computer Vision for Scientific Data",
    body:
      "Detection and segmentation in low-data, high-stakes domains — aerial imagery, medical scans, scientific instruments. The benchmarks are narrow; the deployments are not. I care about robustness under distribution shift and the calibration of confidence under genuine novelty.",
    question:
      "The question I keep returning to: what does generalisation mean when the test set isn't drawn from the same world?",
  },
];

export const ResearchInterests = () => (
  <section
    id="research"
    className="relative py-24 md:py-32 overflow-hidden"
  >
    <ActivationHeatmapAmbient side="left" />
    <ActivationHeatmapAmbient side="right" />
    <div className="relative max-w-6xl mx-auto px-6 md:px-10">
      <Reveal variant="feature-pyramid">
        <SectionLabel number="05">Research · Focus</SectionLabel>
      </Reveal>
      <Reveal variant="feature-pyramid" delay={80}>
        <AnimatedHeadline
          as="h2"
          stagger={70}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-ink mb-12 md:mb-16 max-w-3xl"
        >
          What I'm thinking about.
        </AnimatedHeadline>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {topics.map((t, i) => (
          <Reveal
            key={t.title}
            variant="feature-pyramid"
            delay={i * 110}
            className="h-full"
          >
            <article className="h-full bg-surface border border-border border-l-[3px] border-l-accent-ai p-7 md:p-8 flex flex-col rounded-[var(--radius)]">
              <h3 className="font-display text-2xl md:text-[1.7rem] font-extrabold leading-tight text-ink mb-4">
                {t.title}
              </h3>
              <p className="text-ink-secondary text-[15px] leading-[1.7] mb-6">
                {t.body}
              </p>
              <p className="mt-auto pt-4 border-t border-border italic text-ink text-[14px] leading-relaxed">
                {t.question}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);