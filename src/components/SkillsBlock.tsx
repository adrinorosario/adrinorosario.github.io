import { Cpu, Brain, Wrench, type LucideIcon } from "lucide-react";
import { SectionLabel } from "./SectionLabel";
import { TensorFieldAmbient } from "./ambient/TensorFieldAmbient";
import { Reveal } from "./Reveal";

interface Group {
  label: string;
  icon: LucideIcon;
  items: string[];
}

const groups: Group[] = [
  {
    label: "Deep Learning",
    icon: Brain,
    items: ["PyTorch", "Computer Vision", "Model Efficiency", "Mobile AI", "TensorFlow"],
  },
  {
    label: "ML & Data",
    icon: Cpu,
    items: ["Classical ML", "Large-scale Datasets", "Data Analysis", "Scikit-learn", "Pandas"],
  },
  {
    label: "Research",
    icon: Wrench,
    items: ["Visual Architectures", "Legal NLP", "Empirical Studies", "Experimentation", "Python"],
  },
];

export const SkillsBlock = () => (
  <section className="relative py-24 md:py-32 overflow-hidden">
    <TensorFieldAmbient side="left" />
    <TensorFieldAmbient side="right" />
    <div className="relative max-w-6xl mx-auto px-6 md:px-10">
      <Reveal variant="fade-up">
        <SectionLabel number="05">Stack</SectionLabel>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-10 md:gap-14">
        {groups.map((g, gi) => {
          const Icon = g.icon;
          return (
            <Reveal key={g.label} variant="feature-pyramid" delay={gi * 110}>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-accent-ai/40">
                <span className="inline-flex items-center justify-center w-10 h-10 border border-accent-ai/50 bg-accent-ai/5">
                  <Icon className="w-5 h-5 text-accent-ai" strokeWidth={2.25} />
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-extrabold text-ink">
                  {g.label}
                </h3>
              </div>
              <ul className="space-y-1">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-[15px] font-semibold text-ink border-b border-border py-2.5 flex items-center justify-between group hover:text-accent-ai hover:border-accent-ai/40 transition-colors"
                  >
                    <span>{item}</span>
                    <span className="font-mono text-xs text-accent-ai opacity-0 group-hover:opacity-100 transition-opacity">
                      ✓
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);