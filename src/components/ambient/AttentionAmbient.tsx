import { useEffect, useRef } from "react";

/**
 * Attention-mechanism ambient.
 * Renders two parallel "token" rows with thin attention edges whose
 * opacity pulses, evoking the scaled-dot-product matrix.
 */
interface Props {
  side?: "left" | "right";
}

export const AttentionAmbient = ({ side = "right" }: Props) => {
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
      getComputedStyle(document.documentElement).getPropertyValue("--accent-ai").trim() ||
      "205 85% 52%";

    const N = 9;
    let t = 0;

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const c = accent();

      const topY = h * 0.25;
      const botY = h * 0.75;
      const xs = Array.from({ length: N }).map((_, i) => ((i + 0.5) / N) * w);

      // attention edges
      for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
          const weight =
            (Math.sin(i * 0.7 + j * 0.4 + t * 0.01) + 1) / 2;
          if (weight < 0.55) continue;
          ctx.beginPath();
          ctx.moveTo(xs[i], topY);
          ctx.lineTo(xs[j], botY);
          ctx.strokeStyle = `hsl(${c} / ${(weight - 0.5) * 0.18})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      // tokens
      xs.forEach((x) => {
        ctx.beginPath();
        ctx.arc(x, topY, 2, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${c} / 0.45)`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, botY, 2, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${c} / 0.45)`;
        ctx.fill();
      });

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
      } w-[26%]`}
    >
      <canvas ref={canvasRef} aria-hidden="true" role="presentation" className="w-full h-full opacity-55" />
    </div>
  );
};