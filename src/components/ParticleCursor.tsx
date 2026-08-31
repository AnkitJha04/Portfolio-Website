import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; vx: number; vy: number; life: number };

export function ParticleCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const dots: Dot[] = [];
    const ring = { x: -100, y: -100, tx: -100, ty: -100 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const onMove = (e: MouseEvent) => {
      ring.tx = e.clientX;
      ring.ty = e.clientY;
      for (let i = 0; i < 2; i++) {
        dots.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 1.1,
          vy: (Math.random() - 0.5) * 1.1,
          life: 1,
        });
      }
      if (dots.length > 180) dots.splice(0, dots.length - 180);
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ring.x += (ring.tx - ring.x) * 0.16;
      ring.y += (ring.ty - ring.y) * 0.16;

      for (let i = dots.length - 1; i >= 0; i--) {
        const d = dots[i]!;
        d.x += d.vx;
        d.y += d.vy;
        d.life -= 0.024;
        if (d.life <= 0) {
          dots.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.5 * d.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124, 58, 237, ${d.life * 0.7})`;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(ring.x, ring.y, 15, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(59, 130, 246, 0.55)";
      ctx.lineWidth = 1;
      ctx.stroke();

      raf = requestAnimationFrame(tick);
    };
    tick();

    window.addEventListener("mousemove", onMove);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] hidden md:block"
    />
  );
}
