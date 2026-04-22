import { ArrowRight } from "lucide-react";
import { HeroNeuralNet } from "./HeroNeuralNet";

interface HeroProps {
  onProjectsClick?: () => void;
}

export const Hero = ({ onProjectsClick }: HeroProps) => {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden"
    >
      {/* SVG background — desktop only, full bleed, very subtle */}
      <div className="hidden md:block absolute inset-0 pointer-events-none">
        <HeroNeuralNet />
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
          <p className="font-mono text-[15px] font-semibold text-ink-secondary mb-6 tracking-widest">
            AI · SYSTEMS · ENGINEERING
          </p>
          <h1 className="font-display text-2xl md:text-4xl lg:text-5xl font-extrabold leading-[1.05] tracking-tight text-ink mb-8">
            Building intelligent
            <br />
            systems that
            <br />
            <span className="italic font-light">actually ship.</span>
          </h1>
          <p className="text-lg md:text-xl text-ink-secondary max-w-xl mb-10 leading-relaxed">
            Engineer working at the intersection of machine learning and
            high-performance systems. I care about latency, correctness, and
            writing the kind of code other people can read at 2am.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              onClick={onProjectsClick}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-ink text-paper text-sm font-medium hover:bg-accent-ai transition-colors"
            >
              View Projects
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-ink/80 text-ink text-sm font-medium hover:bg-ink hover:text-paper transition-colors"
            >
              Resume / CV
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
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};