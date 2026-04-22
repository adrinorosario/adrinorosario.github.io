import { useEffect, useRef, useState } from "react";

/**
 * Detection bounding-box cursor.
 * A thin rectangle with 4 corner markers that follows the pointer.
 * - Hidden on touch devices and when the user prefers reduced motion.
 * - Becomes more visible (larger + accent color) over interactive elements.
 * - Theme-aware via CSS tokens (text-primary on light, accent-ai on dark).
 */
export const DetectionCursor = () => {
  const ref = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);
  const target = useRef({ x: -100, y: -100 });
  const current = useRef({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);
  const [hot, setHot] = useState(false);
  const [label, setLabel] = useState("cursor");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };
    const onOver = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest(
        "a, button, [role='button'], input, textarea, select, [data-cursor-hot]",
      );
      if (el) {
        setHot(true);
        const tag = el.tagName.toLowerCase();
        const explicit = (el as HTMLElement).dataset?.cursorLabel;
        setLabel(explicit ?? (tag === "a" ? "link" : tag === "button" ? "action" : "input"));
      } else {
        setHot(false);
        setLabel("cursor");
      }
    };
    const onLeave = () => {
      target.current.x = -200;
      target.current.y = -200;
    };

    const tick = () => {
      // simple lerp for HIG-style smooth, never laggy
      current.current.x += (target.current.x - current.current.x) * 0.28;
      current.current.y += (target.current.y - current.current.y) * 0.28;
      const node = ref.current;
      if (node) {
        node.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    document.documentElement.classList.add("has-detection-cursor");
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-detection-cursor");
    };
  }, []);

  if (!enabled) return null;

  const size = hot ? 44 : 28;
  const corner = hot ? 8 : 6;
  const colorVar = hot ? "var(--accent-ai)" : "var(--text-primary)";
  const opacity = hot ? 0.95 : 0.55;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-normal"
      style={{
        width: size,
        height: size,
        transition: "width 180ms cubic-bezier(.2,.8,.2,1), height 180ms cubic-bezier(.2,.8,.2,1)",
      }}
    >
      {/* Corner brackets — drawn with 4 absolute spans */}
      {(["tl", "tr", "bl", "br"] as const).map((pos) => {
        const base: React.CSSProperties = {
          position: "absolute",
          width: corner,
          height: corner,
          borderColor: `hsl(${colorVar} / ${opacity})`,
          transition: "border-color 180ms ease, width 180ms ease, height 180ms ease",
        };
        const map: Record<typeof pos, React.CSSProperties> = {
          tl: { ...base, top: 0, left: 0, borderTop: "1.5px solid", borderLeft: "1.5px solid" },
          tr: { ...base, top: 0, right: 0, borderTop: "1.5px solid", borderRight: "1.5px solid" },
          bl: { ...base, bottom: 0, left: 0, borderBottom: "1.5px solid", borderLeft: "1.5px solid" },
          br: { ...base, bottom: 0, right: 0, borderBottom: "1.5px solid", borderRight: "1.5px solid" },
        };
        return <span key={pos} style={map[pos]} />;
      })}
      {/* Faint center crosshair dot */}
      <span
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 2,
          height: 2,
          background: `hsl(${colorVar} / ${hot ? 0.9 : 0.4})`,
          transform: "translate(-50%, -50%)",
          transition: "background 180ms ease",
        }}
      />
      {/* Detection label, only when hot */}
      <span
        ref={labelRef}
        style={{
          position: "absolute",
          top: -14,
          left: -1,
          fontFamily: "'Courier New', ui-monospace, monospace",
          fontSize: 9,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: `hsl(${colorVar})`,
          opacity: hot ? 0.9 : 0,
          transition: "opacity 180ms ease",
          whiteSpace: "nowrap",
        }}
      >
        {label} · 0.9{hot ? "8" : "2"}
      </span>
    </div>
  );
};