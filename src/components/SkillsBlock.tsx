import { SectionLabel } from "./SectionLabel";

const groups = [
  {
    label: "Systems",
    items: ["C++20", "Rust", "CUDA", "Linux", "epoll", "gRPC", "Tokio"],
  },
  {
    label: "ML / AI",
    items: ["PyTorch", "TensorRT", "Triton", "FSDP", "Tokenizers", "vLLM"],
  },
  {
    label: "Tools",
    items: ["Python", "Nsight", "DuckDB", "Slurm", "Prometheus", "OpenTelemetry"],
  },
];

export const SkillsBlock = () => (
  <section className="py-24 md:py-32">
    <div className="max-w-6xl mx-auto px-6 md:px-10">
      <SectionLabel number="05">Stack</SectionLabel>
      <div className="grid md:grid-cols-3 gap-12 md:gap-16">
        {groups.map((g) => (
          <div key={g.label}>
            <h3 className="font-display text-2xl font-extrabold text-ink mb-6">
              {g.label}
            </h3>
            <ul className="space-y-2">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="font-mono text-sm text-ink-secondary border-b border-border py-2 flex items-center justify-between group"
                >
                  <span>{item}</span>
                  <span className="font-mono text-[10px] text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity">
                    ✓
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);