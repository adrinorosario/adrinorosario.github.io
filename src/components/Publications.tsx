import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./Reveal";
import { publications, type PublicationType } from "@/data/publications";
import { cn } from "@/lib/utils";

const typeStyle: Record<PublicationType, string> = {
  paper: "border-accent-ai/60 text-accent-ai",
  report: "border-accent-systems/60 text-accent-systems",
  thesis: "border-accent-insights/60 text-accent-insights",
};

const typeLabel: Record<PublicationType, string> = {
  paper: "PAPER",
  report: "REPORT",
  thesis: "THESIS",
};

export const Publications = () => (
  <section
    id="publications"
    className="relative py-24 md:py-32 border-y border-border"
  >
    <div className="relative max-w-5xl mx-auto px-6 md:px-10">
      <Reveal variant="fade-up">
        <SectionLabel number="03">Publications · Reports</SectionLabel>
      </Reveal>
      <ul className="divide-y divide-border border-y border-border">
        {publications.map((p, i) => (
          <Reveal as="li" key={p.title} variant="token-stream" delay={i * 70}>
            <a
              href={p.url}
              target={p.url.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 md:gap-6 py-5 md:py-6"
            >
              <span
                className={cn(
                  "font-mono text-[10px] tracking-[0.25em] border px-2 py-0.5 rounded-[var(--radius)]",
                  typeStyle[p.type],
                )}
              >
                {typeLabel[p.type]}
              </span>
              <span className="min-w-0">
                <span className="block font-display text-lg md:text-xl font-extrabold text-ink leading-snug group-hover:text-accent-ai transition-colors">
                  {p.title}
                </span>
                <span className="block font-mono text-xs text-ink-muted mt-1 tracking-wide">
                  {p.venue} · {p.date}
                </span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-accent-ai group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
            </a>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);