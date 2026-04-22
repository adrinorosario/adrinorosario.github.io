import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "fade-up" | "bbox" | "token-stream" | "scan" | "feature-pyramid";

interface Props {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "article" | "li";
}

/**
 * Scroll-triggered reveal wrapper. Variants are tuned per section:
 *  - fade-up: HIG default, gentle rise.
 *  - bbox: detection-style — corner brackets sweep in then content fades.
 *  - token-stream: NLP — slight horizontal slide with staggered opacity.
 *  - scan: vision — a thin horizontal line sweeps once, then reveal.
 *  - feature-pyramid: vision — scales up subtly through 3 implied layers.
 * Honors prefers-reduced-motion.
 */
export const Reveal = ({
  children,
  variant = "fade-up",
  delay = 0,
  className,
  as: Tag = "div",
}: Props) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const base =
    "relative transition-all duration-[750ms] ease-[cubic-bezier(.2,.8,.2,1)] will-change-transform";
  const variants: Record<Variant, { hidden: string; shown: string }> = {
    "fade-up": {
      hidden: "opacity-0 translate-y-4",
      shown: "opacity-100 translate-y-0",
    },
    bbox: {
      hidden: "opacity-0 -translate-x-2",
      shown: "opacity-100 translate-x-0",
    },
    "token-stream": {
      hidden: "opacity-0 translate-x-3",
      shown: "opacity-100 translate-x-0",
    },
    scan: {
      hidden: "opacity-0",
      shown: "opacity-100",
    },
    "feature-pyramid": {
      hidden: "opacity-0 scale-[.985]",
      shown: "opacity-100 scale-100",
    },
  };

  const v = variants[variant];

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={cn(base, visible ? v.shown : v.hidden, className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* bbox brackets that sweep in */}
      {variant === "bbox" && (
        <span aria-hidden className="pointer-events-none absolute inset-0">
          <span
            className={cn(
              "absolute top-0 left-0 w-3 h-3 border-t border-l border-accent-ai/60 transition-all duration-700",
              visible ? "opacity-100 -translate-x-0 -translate-y-0" : "opacity-0 -translate-x-2 -translate-y-2",
            )}
          />
          <span
            className={cn(
              "absolute top-0 right-0 w-3 h-3 border-t border-r border-accent-ai/60 transition-all duration-700 delay-75",
              visible ? "opacity-100" : "opacity-0 translate-x-2 -translate-y-2",
            )}
          />
          <span
            className={cn(
              "absolute bottom-0 left-0 w-3 h-3 border-b border-l border-accent-ai/60 transition-all duration-700 delay-150",
              visible ? "opacity-100" : "opacity-0 -translate-x-2 translate-y-2",
            )}
          />
          <span
            className={cn(
              "absolute bottom-0 right-0 w-3 h-3 border-b border-r border-accent-ai/60 transition-all duration-700 delay-200",
              visible ? "opacity-100" : "opacity-0 translate-x-2 translate-y-2",
            )}
          />
        </span>
      )}
      {variant === "scan" && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute left-0 right-0 h-px bg-accent-ai/50 transition-all ease-out",
            visible ? "opacity-0 top-full duration-[1100ms]" : "opacity-100 top-0 duration-0",
          )}
        />
      )}
      {children}
    </Tag>
  );
};