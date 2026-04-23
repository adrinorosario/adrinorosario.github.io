import { useEffect, useRef } from "react";

/**
 * Latent-space projection ambient.
 * A scatter of points that slowly drifts and re-clusters, mimicking
 * a t-SNE / UMAP projection re-running. Used behind writing/insights.
 */
interface Props {
  side?: "left" | "right";
}

export const LatentSpaceAmbient = ({ side = "right" }: Props) => {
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
      getComputedStyle(document.documentElement).getPropertyValue("--accent-insights").trim() ||
      "220 65% 60%";

    type P = { x: number; y: number; vx: number; vy: number; cluster: number };
    let pts: P[] = [];
    const seed = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const clusters = [
        { cx: w * 0.3, cy: h * 0.3 },
        { cx: w * 0.7, cy: h * 0.4 },
        { cx: w * 0.5, cy: h * 0.75 },
      ];
      pts = Array.from({ length: 80 }).map(() => {
        const ci = Math.floor(Math.random() * clusters.length);
        const c = clusters[ci];
        return {
          x: c.cx + (Math.random() - 0.5) * 80,
          y: c.cy + (Math.random() - 0.5) * 80,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          cluster: ci,
        };
      });
    };
    seed();

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const c = accent();

      pts.forEach((p) => {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${c} / ${0.18 + p.cluster * 0.06})`;
        ctx.fill();
      });

      // soft cluster halos
      [0, 1, 2].forEach((ci) => {
        const cps = pts.filter((p) => p.cluster === ci);
        if (!cps.length) return;
        const cx = cps.reduce((s, p) => s + p.x, 0) / cps.length;
        const cy = cps.reduce((s, p) => s + p.y, 0) / cps.length;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 90);
        grad.addColorStop(0, `hsl(${c} / 0.10)`);
        grad.addColorStop(1, `hsl(${c} / 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(cx - 90, cy - 90, 180, 180);
      });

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
      } w-[28%]`}
    >
      <canvas ref={canvasRef} aria-hidden="true" role="presentation" className="w-full h-full opacity-55" />
    </div>
  );
};