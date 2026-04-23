import { useEffect, useRef } from "react";

/**
 * Tensor-field ambient background.
 * Slowly drifting curves with sampled tensor dots — evokes activations
 * propagating through a PyTorch / JAX computation graph. Low opacity,
 * sits behind content.
 */
interface Props {
  side?: "left" | "right" | "both";
  className?: string;
}

export const TensorFieldAmbient = ({ side = "both", className = "" }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const readColor = () => {
      const root = getComputedStyle(document.documentElement);
      return root.getPropertyValue("--accent-ai").trim() || "205 85% 52%";
    };

    let t = 0;
    const lines = 6;

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const color = readColor();

      for (let i = 0; i < lines; i++) {
        const phase = t * 0.0006 + i * 0.7;
        const baseX = (i / lines) * w;
        ctx.beginPath();
        for (let y = 0; y <= h; y += 8) {
          const wobble =
            Math.sin(y * 0.012 + phase) * 22 +
            Math.sin(y * 0.005 - phase * 1.3) * 14;
          const x = baseX + wobble;
          if (y === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `hsl(${color} / ${0.06 + (i % 2) * 0.02})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // sampled tensor dots
        for (let k = 0; k < 4; k++) {
          const ny = ((t * 0.04 + k * 90 + i * 30) % h);
          const wobble =
            Math.sin(ny * 0.012 + phase) * 22 +
            Math.sin(ny * 0.005 - phase * 1.3) * 14;
          ctx.beginPath();
          ctx.arc(baseX + wobble, ny, 1.4, 0, Math.PI * 2);
          ctx.fillStyle = `hsl(${color} / 0.18)`;
          ctx.fill();
        }
      }

      t += reduced ? 0 : 1;
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  const sideClass =
    side === "left"
      ? "left-0 w-[28%]"
      : side === "right"
      ? "right-0 w-[28%]"
      : "inset-x-0";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute top-0 bottom-0 ${sideClass} ${className}`}
    >
      <canvas ref={canvasRef} aria-hidden="true" role="presentation" className="w-full h-full opacity-60" />
    </div>
  );
};