import { useEffect, useRef } from "react";

/**
 * Gradient-descent trajectory ambient.
 * Renders faint contour lines (loss landscape) and a slowly stepping
 * trajectory that walks toward the basin. Loops indefinitely with
 * different random seeds.
 */
interface Props {
  side?: "left" | "right";
}

export const GradientDescentAmbient = ({ side = "left" }: Props) => {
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

    let path: { x: number; y: number }[] = [];
    let cx = 0;
    let cy = 0;
    let frame = 0;

    const reset = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      cx = w * (0.15 + Math.random() * 0.25);
      cy = h * (0.1 + Math.random() * 0.25);
      path = [{ x: cx, y: cy }];
    };
    reset();

    const minimum = () => ({
      x: canvas.clientWidth * 0.55,
      y: canvas.clientHeight * 0.7,
    });

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const c = accent();

      // contour ellipses around the basin
      const m = minimum();
      ctx.lineWidth = 1;
      for (let i = 1; i <= 6; i++) {
        ctx.beginPath();
        ctx.ellipse(m.x, m.y, 30 * i, 18 * i, -0.35, 0, Math.PI * 2);
        ctx.strokeStyle = `hsl(${c} / ${0.05 + (6 - i) * 0.012})`;
        ctx.stroke();
      }

      // step the descent
      if (!reduced && frame % 6 === 0 && path.length < 90) {
        const last = path[path.length - 1];
        const dx = (m.x - last.x) * 0.04 + (Math.random() - 0.5) * 6;
        const dy = (m.y - last.y) * 0.04 + (Math.random() - 0.5) * 6;
        path.push({ x: last.x + dx, y: last.y + dy });
      }
      if (path.length >= 90) {
        // fade then reset
        if (frame % 240 === 0) reset();
      }

      // draw trajectory
      ctx.beginPath();
      path.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.strokeStyle = `hsl(${c} / 0.35)`;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // step markers
      path.forEach((p, i) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, i === path.length - 1 ? 2.4 : 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${c} / ${i === path.length - 1 ? 0.8 : 0.3})`;
        ctx.fill();
      });

      frame += 1;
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
      } w-[26%]`}
    >
      <canvas ref={canvasRef} aria-hidden="true" role="presentation" className="w-full h-full opacity-50" />
    </div>
  );
};