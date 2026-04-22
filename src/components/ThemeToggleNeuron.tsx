import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

/**
 * A "neuron" button that toggles dark / light mode.
 * Designed to sit on top of the hero neural-net background, visually
 * masquerading as one of the network's nodes.
 */
export const ThemeToggleNeuron = () => {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="group relative inline-flex items-center justify-center w-11 h-11 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-ai focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full"
    >
      {/* outer pulsing rings — match the neural-net node aesthetic */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-full border border-accent-ai/30 group-hover:border-accent-ai/60 transition-colors"
      />
      <span
        aria-hidden
        className="absolute inset-1.5 rounded-full border border-accent-ai/20 group-hover:border-accent-ai/45 transition-colors"
      />
      {/* connection lines — fake synapses */}
      <span
        aria-hidden
        className="absolute top-1/2 -left-6 w-6 h-px bg-gradient-to-l from-accent-ai/40 to-transparent group-hover:from-accent-ai transition-colors"
      />
      <span
        aria-hidden
        className="absolute top-1/2 -right-6 w-6 h-px bg-gradient-to-r from-accent-ai/40 to-transparent group-hover:from-accent-ai transition-colors"
      />
      <span
        aria-hidden
        className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-px h-5 bg-gradient-to-b from-accent-ai/40 to-transparent group-hover:from-accent-ai transition-colors"
      />

      {/* core neuron */}
      <span
        aria-hidden
        className="relative flex items-center justify-center w-6 h-6 rounded-full bg-accent-ai/15 group-hover:bg-accent-ai/30 transition-all duration-300 group-hover:scale-110 shadow-[0_0_18px_-4px_hsl(var(--accent-ai)/0.6)]"
      >
        <span className="absolute inset-1 rounded-full bg-accent-ai animate-node-glow" />
        {isDark ? (
          <Sun
            className="relative w-3 h-3 text-paper opacity-0 group-hover:opacity-100 transition-opacity"
            strokeWidth={2.5}
          />
        ) : (
          <Moon
            className="relative w-3 h-3 text-paper opacity-0 group-hover:opacity-100 transition-opacity"
            strokeWidth={2.5}
          />
        )}
      </span>

      {/* tooltip label */}
      <span className="pointer-events-none absolute top-full mt-3 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.3em] uppercase text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        {isDark ? "→ Light" : "→ Dark"}
      </span>
    </button>
  );
};