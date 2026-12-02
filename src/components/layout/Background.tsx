import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useMotionPrefs } from "@/context/MotionProvider";
import { useParallax } from "@/hooks/useParallax";
import { pointer } from "@/lib/pointer";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
}

/**
 * Лёгкое поле частиц на одном canvas (никаких тысяч DOM-элементов).
 * Частицы отталкиваются от курсора и соединяются тонкими линиями.
 * Цикл ставится на паузу, когда вкладка скрыта, и отключается в спокойном режиме.
 */
function ParticleField() {
  const { calm, lite } = useMotionPrefs();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : 1.5);
    const count = lite ? 24 : 58;
    const linkDist = lite ? 100 : 130;
    let w = 0;
    let h = 0;
    let raf = 0;
    let particles: Particle[] = [];

    const seed = () => {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.5,
        a: Math.random() * 0.5 + 0.25,
      }));
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0) seed();
      if (calm) draw(false);
    };

    const draw = (move: boolean) => {
      ctx.clearRect(0, 0, w, h);
      const p0 = pointer.raw;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (move) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = w + 10;
          else if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10;
          else if (p.y > h + 10) p.y = -10;
          if (p0.active) {
            const dx = p.x - p0.x;
            const dy = p.y - p0.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 22500 && d2 > 1) {
              const d = Math.sqrt(d2);
              const f = (150 - d) / 150;
              p.x += (dx / d) * f * 1.6;
              p.y += (dy / d) * f * 1.6;
            }
          }
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDist * linkDist) {
            const alpha = (1 - Math.sqrt(d2) / linkDist) * 0.16;
            ctx.strokeStyle = `rgba(200,225,255,${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        if (p0.active && move) {
          const dx = p.x - p0.x;
          const dy = p.y - p0.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 32400) {
            ctx.strokeStyle = `rgba(255,255,255,${(1 - Math.sqrt(d2) / 180) * 0.28})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p0.x, p0.y);
            ctx.stroke();
          }
        }
      }
    };

    const loop = () => {
      draw(true);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!calm && !raf) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [calm, lite]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

/** Фиксированный фон всего сайта: сетка с параллаксом, световые ореолы и частицы. */
export function Background() {
  const grid = useParallax(14);
  const glowA = useParallax(-30);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink">
      <motion.div
        className="grid-bg absolute -inset-20 opacity-90"
        style={{
          x: grid.x,
          y: grid.y,
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, #000 20%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, #000 20%, transparent 78%)",
        }}
      />
      <motion.div
        className="absolute -left-[20%] -top-[25%] h-[75vmax] w-[75vmax] rounded-full"
        style={{
          x: glowA.x,
          y: glowA.y,
          background: "radial-gradient(circle, rgba(255,255,255,0.075) 0%, transparent 62%)",
        }}
      />
      <div
        className="absolute -bottom-[30%] -right-[25%] h-[70vmax] w-[70vmax] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(159,208,255,0.07) 0%, transparent 62%)" }}
      />
      <ParticleField />
      {/* Лёгкое виньетирование по краям */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.65) 100%)" }}
      />
    </div>
  );
}
