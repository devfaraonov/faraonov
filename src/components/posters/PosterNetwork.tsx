import { useEffect, useRef } from "react";
import { useMotionPrefs } from "@/context/MotionProvider";
import { useInView } from "@/hooks/useInView";

interface Node {
  bx: number; // базовая позиция 0…1
  by: number;
  ph: number; // фаза дрейфа
}
interface Edge {
  a: number;
  b: number;
}
interface Pulse {
  edge: number;
  t: number;
  speed: number;
  forward: boolean;
}
interface Ripple {
  x: number;
  y: number;
  t: number;
}

/**
 * POSTER 02 — BUILD THE FUTURE.
 * Сеть из точек и линий, по которым бегут световые импульсы.
 * Курсор притягивает узлы и подсвечивает рёбра; нажатие запускает импульсы из ближайшего узла.
 * Цикл анимации работает только пока постер виден на экране.
 */
export function PosterNetwork() {
  const { calm, lite } = useMotionPrefs();
  const [wrapRef, inView] = useInView<HTMLDivElement>("60px");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ptr = useRef({ x: 0, y: 0, active: false });
  const burst = useRef<(x: number, y: number) => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !wrap || !ctx) return;

    const COLS = lite ? 4 : 5;
    const ROWS = lite ? 6 : 7;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    // Узлы на «дрожащей» сетке и рёбра между соседями
    const nodes: Node[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        nodes.push({
          bx: (c + 0.5 + (Math.random() - 0.5) * 0.45) / COLS,
          by: (r + 0.5 + (Math.random() - 0.5) * 0.45) / ROWS,
          ph: Math.random() * Math.PI * 2,
        });
      }
    }
    const edges: Edge[] = [];
    const idx = (r: number, c: number) => r * COLS + c;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (c + 1 < COLS && Math.random() < 0.85) edges.push({ a: idx(r, c), b: idx(r, c + 1) });
        if (r + 1 < ROWS && Math.random() < 0.85) edges.push({ a: idx(r, c), b: idx(r + 1, c) });
        if (r + 1 < ROWS && c + 1 < COLS && Math.random() < 0.35) edges.push({ a: idx(r, c), b: idx(r + 1, c + 1) });
      }
    }

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let spawnTimer = 0;
    const pulses: Pulse[] = [];
    const ripples: Ripple[] = [];
    const P: Array<{ x: number; y: number; hot: number }> = nodes.map(() => ({ x: 0, y: 0, hot: 0 }));

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frame(performance.now(), 0);
    };

    const spawn = (edge: number, forward = Math.random() > 0.5) => {
      if (pulses.length < 40) pulses.push({ edge, t: 0, speed: 0.0005 + Math.random() * 0.0006, forward });
    };

    burst.current = (x, y) => {
      let best = 0;
      let bestD = Infinity;
      P.forEach((p, i) => {
        const d = (p.x - x) ** 2 + (p.y - y) ** 2;
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      ripples.push({ x: P[best].x, y: P[best].y, t: 0 });
      edges.forEach((e, i) => {
        if (e.a === best) spawn(i, true);
        else if (e.b === best) spawn(i, false);
      });
    };

    function frame(time: number, dt: number) {
      ctx!.clearRect(0, 0, w, h);
      const mouse = ptr.current;

      // позиции узлов: мягкий дрейф + притяжение к курсору
      nodes.forEach((n, i) => {
        let x = n.bx * w + Math.sin(time * 0.0006 + n.ph) * 6;
        let y = n.by * h + Math.cos(time * 0.0005 + n.ph * 1.3) * 6;
        let hot = 0;
        if (mouse.active) {
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const d = Math.hypot(dx, dy);
          if (d < 130) {
            hot = 1 - d / 130;
            x += dx * hot * 0.3;
            y += dy * hot * 0.3;
          }
        }
        P[i].x = x;
        P[i].y = y;
        P[i].hot = hot;
      });

      // рёбра
      for (const e of edges) {
        const a = P[e.a];
        const b = P[e.b];
        const heat = Math.max(a.hot, b.hot);
        ctx!.strokeStyle = `rgba(255,255,255,${0.13 + heat * 0.55})`;
        ctx!.lineWidth = 0.8 + heat * 0.9;
        ctx!.beginPath();
        ctx!.moveTo(a.x, a.y);
        ctx!.lineTo(b.x, b.y);
        ctx!.stroke();
      }

      // линии к курсору
      if (mouse.active) {
        for (const p of P) {
          if (p.hot > 0.15) {
            ctx!.strokeStyle = `rgba(159,208,255,${p.hot * 0.6})`;
            ctx!.lineWidth = 0.7;
            ctx!.beginPath();
            ctx!.moveTo(p.x, p.y);
            ctx!.lineTo(mouse.x, mouse.y);
            ctx!.stroke();
          }
        }
      }

      // импульсы
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed * dt;
        if (p.t >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        const e = edges[p.edge];
        const a = P[p.forward ? e.a : e.b];
        const b = P[p.forward ? e.b : e.a];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        ctx!.fillStyle = "rgba(255,255,255,0.16)";
        ctx!.beginPath();
        ctx!.arc(x, y, 9, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.fillStyle = "#fff";
        ctx!.beginPath();
        ctx!.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx!.fill();
      }

      // волны от нажатия
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.t += dt * 0.0016;
        if (r.t >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        ctx!.strokeStyle = `rgba(255,255,255,${0.7 * (1 - r.t)})`;
        ctx!.lineWidth = 1.2;
        ctx!.beginPath();
        ctx!.arc(r.x, r.y, 6 + r.t * 70, 0, Math.PI * 2);
        ctx!.stroke();
      }

      // узлы
      for (const p of P) {
        ctx!.fillStyle = `rgba(255,255,255,${0.7 + p.hot * 0.3})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, 2.2 + p.hot * 3, 0, Math.PI * 2);
        ctx!.fill();
        if (p.hot > 0.1) {
          ctx!.strokeStyle = `rgba(255,255,255,${p.hot * 0.6})`;
          ctx!.lineWidth = 1;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, 7 + p.hot * 6, 0, Math.PI * 2);
          ctx!.stroke();
        }
      }
    }

    const loop = (time: number) => {
      const dt = Math.min(time - (last || time), 50);
      last = time;
      spawnTimer += dt;
      if (spawnTimer > 520) {
        spawnTimer = 0;
        spawn(Math.floor(Math.random() * edges.length));
      }
      frame(time, dt);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!calm && inView && !document.hidden && !raf) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      burst.current = () => {};
    };
  }, [calm, lite, inView, wrapRef]);

  const local = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        data-cursor
        className="absolute inset-0 h-full w-full cursor-crosshair"
        style={{ touchAction: "pan-y" }}
        onPointerMove={(e) => {
          const p = local(e);
          ptr.current = { ...p, active: true };
        }}
        onPointerLeave={() => (ptr.current.active = false)}
        onPointerUp={(e) => e.pointerType !== "mouse" && (ptr.current.active = false)}
        onPointerDown={(e) => {
          const p = local(e);
          ptr.current = { ...p, active: true };
          burst.current(p.x, p.y);
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-14 z-[5] px-6 font-display font-bold uppercase leading-[0.92] tracking-tight">
        <span className="text-outline block text-[11cqw]">Build</span>
        <span className="block text-[8cqw] text-ash-2">the</span>
        <span className="glow-text block text-[17cqw] text-snow">Future</span>
      </div>
    </div>
  );
}
