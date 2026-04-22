import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
  /** Per-word stagger in ms */
  stagger?: number;
  /** Delay before the first word appears */
  delay?: number;
  as?: "h1" | "h2" | "h3";
}

/**
 * AnimatedHeadline — splits the headline by whitespace and reveals
 * word-by-word with a measured, premium cadence (HIG-style).
 * Preserves <br/> and inline elements by walking the children tree.
 */
export const AnimatedHeadline = ({
  children,
  className,
  stagger = 70,
  delay = 0,
  as: Tag = "h2",
}: Props) => {
  const ref = useRef<HTMLHeadingElement>(null);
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
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  let wordIndex = 0;
  const wrapWords = (node: ReactNode): ReactNode => {
    if (typeof node === "string") {
      const parts = node.split(/(\s+)/);
      return parts.map((p, i) => {
        if (/^\s+$/.test(p) || p === "") return p;
        const idx = wordIndex++;
        return (
          <span
            key={`w-${idx}-${i}`}
            className="inline-block overflow-hidden align-baseline"
          >
            <span
              className={cn(
                "inline-block transition-all ease-[cubic-bezier(.2,.8,.2,1)] duration-700 will-change-transform",
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-[0.6em]",
              )}
              style={{ transitionDelay: `${delay + idx * stagger}ms` }}
            >
              {p}
            </span>
          </span>
        );
      });
    }
    if (Array.isArray(node)) return node.map((n, i) => <span key={i}>{wrapWords(n)}</span>);
    if (node && typeof node === "object" && "props" in (node as object)) {
      // Preserve element type, but recursively wrap its children
      const el = node as React.ReactElement<{ children?: ReactNode }>;
      return {
        ...el,
        props: { ...el.props, children: wrapWords(el.props.children) },
      };
    }
    return node;
  };

  return (
    <Tag ref={ref} className={className}>
      {wrapWords(children)}
    </Tag>
  );
};