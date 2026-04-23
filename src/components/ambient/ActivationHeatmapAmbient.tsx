import { useEffect, useRef } from "react";

/**
 * Activation map / heatmap ambient.
 * A coarse grid where each cell's intensity slowly morphs via
 * layered sin waves, evoking a CNN feature map.
 */
interface Props {
  side?: "left" | "right";
}

export const ActivationHeatmapAmbient = ({ side = "left" }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const accent = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--accent-systems").trim() ||
      "195 70% 48%";

    let t = 0;
    const cell = 22;

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const c = accent();
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      for (let r = 0; r < rows; r++) {
        for (let cI = 0; cI < cols; cI++) {
          const v =
            (Math.sin(cI * 0.5 + t * 0.008) +
              Math.cos(r * 0.4 - t * 0.006) +
              Math.sin((cI + r) * 0.2 + t * 0.004)) /
            3;
          const a = Math.max(0, v) * 0.18;
          if (a < 0.02) continue;
          ctx.fillStyle = `hsl(${c} / ${a})`;
          ctx.fillRect(cI * cell + 1, r * cell + 1, cell - 2, cell - 2);
        }
      }
      if (!reduced) t += 1;
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute top-0 bottom-0 ${
        side === "left" ? "left-0" : "right-0"
      } w-[24%]`}
    >
      <canvas ref={canvasRef} aria-hidden="true" role="presentation" className="w-full h-full opacity-50" />
    </div>
  );
};