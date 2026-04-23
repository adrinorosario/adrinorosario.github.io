import { ArrowRight, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { HeroNeuralNet } from "./HeroNeuralNet";
import { ThemeToggleNeuron } from "./ThemeToggleNeuron";

interface HeroProps {
  onProjectsClick?: () => void;
}

export const Hero = ({ onProjectsClick }: HeroProps) => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 40) setRevealed(true);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden"
    >
      {/* SVG background — desktop only, full bleed, very subtle */}
      <div className="hidden md:block absolute inset-0 pointer-events-none">
        <HeroNeuralNet />
      </div>

      {/* Theme toggle neuron — sits on top of the network, top-right */}
      <div className="absolute top-20 right-6 md:right-12 lg:right-16 z-20">
        <ThemeToggleNeuron />
      </div>

      {/* mobile fallback line */}
      <div className="md:hidden absolute left-0 right-0 top-1/2 h-px bg-border overflow-hidden">
        <div
          className="h-px w-1/3 bg-accent-ai/40 animate-ink-pulse"
          style={{ strokeDasharray: "20 30" }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 w-full">
        <div className="max-w-3xl">
          <p className="font-mono text-[14px] md:text-[15px] font-semibold text-ink-secondary mb-6 tracking-[0.3em]">
            ML RESEARCH · SYSTEMS · ENGINEERING
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-ink mb-8">
            Building intelligent
            <br />
            systems that
            <br />
            <span className="italic font-light">actually ship.</span>
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-ink-secondary max-w-xl mb-10 leading-[1.6]">
            Engineer working at the intersection of machine learning and
            high-performance systems. I care about latency, correctness, and
            writing the kind of code other people can read at 2am.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <button
              onClick={onProjectsClick}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-ink text-paper text-sm font-bold tracking-wide shadow-[0_10px_30px_-12px_hsl(var(--ink)/0.55)] hover:bg-accent-ai hover:shadow-[0_12px_34px_-10px_hsl(var(--accent-ai)/0.7)] transition-all"
            >
              See Projects
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            {/* TODO: place /public/cv.pdf to wire this link to a real CV file */}
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-ink text-ink text-sm font-bold tracking-wide hover:bg-ink hover:text-paper transition-all"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
          </div>
        </div>

        <div className="absolute bottom-6 right-6 md:right-10 hidden md:block">
          <div className="relative bg-paper border border-accent-ai/40 px-5 py-4 shadow-[0_8px_28px_-18px_hsl(var(--accent-ai)/0.55)]">
            {/* corner ticks — subtle "node" frame */}
            <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-accent-ai" />
            <span className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-accent-ai" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-accent-ai" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-accent-ai" />

            <p className="font-mono text-[10px] tracking-[0.3em] text-accent-ai mb-3">
              // STATUS
            </p>
            <ul className="font-mono text-[16px] font-semibold text-ink space-y-2">
              <li className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-ai animate-node-glow" />
                <span>Open to interesting problems</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-ai animate-node-glow" />
                <span>Looking for internships actively</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-ai animate-node-glow" />
                <span>Targeting PhD 2025/26 · UK Universities</span>
              </li>
            </ul>
            <div
              className={`grid transition-all duration-700 ease-out ${
                revealed
                  ? "grid-rows-[1fr] opacity-100 mt-3 pt-3 border-t border-accent-ai/25"
                  : "grid-rows-[0fr] opacity-0 mt-0 pt-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="font-mono text-[11px] leading-relaxed text-ink-secondary max-w-[240px]">
                  <span className="text-accent-ai">→</span> Targeting roles in
                  ML infra, distributed systems &amp; applied research.
                  Available May–Aug 2026.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};