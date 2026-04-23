import {
  Cpu,
  Brain,
  Wrench,
  Cloud,
  type LucideIcon,
} from "lucide-react";
import { SectionLabel } from "./SectionLabel";
import { TensorFieldAmbient } from "./ambient/TensorFieldAmbient";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

type Proficiency = "proficient" | "familiar";

interface Skill {
  name: string;
  proficiency: Proficiency;
}

interface Group {
  label: string;
  icon: LucideIcon;
  items: Skill[];
}

const P = (name: string, proficiency: Proficiency = "proficient"): Skill => ({
  name,
  proficiency,
});

const groups: Group[] = [
  {
    label: "Core ML",
    icon: Brain,
    items: [
      P("Deep Learning"),
      P("Computer Vision"),
      P("NLP / LLMs"),
      P("Quantization & Distillation"),
      P("Retrieval-Augmented Generation"),
      P("Reinforcement Learning", "familiar"),
    ],
  },
  {
    label: "Frameworks & Tools",
    icon: Wrench,
    items: [
      P("PyTorch"),
      P("Hugging Face"),
      P("TensorRT"),
      P("Triton"),
      P("vLLM"),
      P("JAX", "familiar"),
    ],
  },
  {
    label: "MLOps & Deployment",
    icon: Cloud,
    items: [
      P("Docker"),
      P("CUDA"),
      P("Slurm"),
      P("Prometheus"),
      P("OpenTelemetry"),
      P("Kubernetes", "familiar"),
    ],
  },
  {
    label: "Languages & Environments",
    icon: Cpu,
    items: [
      P("Python"),
      P("C++20"),
      P("Rust"),
      P("Linux / Bash"),
      P("gRPC"),
      P("DuckDB"),
    ],
  },
];

export const SkillsBlock = () => (
  <section id="stack" className="relative py-24 md:py-32 overflow-hidden">
    <TensorFieldAmbient side="left" />
    <TensorFieldAmbient side="right" />
    <div className="relative max-w-6xl mx-auto px-6 md:px-10">
      <Reveal variant="fade-up">
        <SectionLabel number="06">Stack</SectionLabel>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-10 md:gap-14">
        {groups.map((g, gi) => {
          const Icon = g.icon;
          return (
            <Reveal key={g.label} variant="feature-pyramid" delay={gi * 110}>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-accent-ai/40">
                <span className="inline-flex items-center justify-center w-10 h-10 border border-accent-ai/50 bg-accent-ai/5">
                  <Icon className="w-5 h-5 text-accent-ai" strokeWidth={2.25} />
                </span>
                <h3 className="font-display text-2xl md:text-[1.75rem] font-extrabold text-ink">
                  {g.label}
                </h3>
              </div>
              <ul className="space-y-1">
                {g.items.map((item) => (
                  <li
                    key={item.name}
                    className="font-mono text-[15px] font-semibold text-ink border-b border-border py-2.5 flex items-center justify-between gap-3 group hover:text-accent-ai hover:border-accent-ai/40 transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden
                        className={cn(
                          "w-1.5 h-1.5 rounded-full shrink-0",
                          item.proficiency === "proficient"
                            ? "bg-accent-ai"
                            : "bg-ink-muted/60",
                        )}
                      />
                      <span>{item.name}</span>
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[10px] tracking-[0.18em] uppercase",
                        item.proficiency === "proficient"
                          ? "text-accent-ai"
                          : "text-ink-muted",
                      )}
                    >
                      {item.proficiency}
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