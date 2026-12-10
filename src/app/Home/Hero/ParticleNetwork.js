"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight floating-dots network. Zero dependencies, single <canvas>.
 * Optimised: spatial grid (no O(n²) loop), batched line paths, pre-rendered glow
 * sprite (no shadowBlur), 30fps cap, DPR 1 on mobile, pauses off-screen / hidden tab.
 */
export default function ParticleNetwork({
  color = "134, 239, 172",
  accent = "255, 255, 255",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    // Phones often have "reduce motion" on (battery saver) - still animate, just gentler.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const FRAME = 1000 / 30;
    const BUCKETS = 4;
    let w = 0, h = 0, dots = [], raf = 0, running = false, visible = true, last = 0;
    let link = 120, link2 = link * link, cell = link, cols = 0, rows = 0, grid = [];
    let speed = 0.35;
    const mouse = { x: -9999, y: -9999 };

    // pre-rendered glow sprite
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 24;
    const sctx = sprite.getContext("2d");
    const g = sctx.createRadialGradient(12, 12, 0, 12, 12, 12);
    g.addColorStop(0, `rgba(${accent}, 1)`);
    g.addColorStop(0.25, `rgba(${color}, 0.85)`);
    g.addColorStop(1, `rgba(${color}, 0)`);
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 24, 24);

    const build = () => {
      const mobile = window.innerWidth < 768;
      const dpr = mobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      link = mobile ? 100 : 130;
      link2 = link * link;
      cell = link;
      cols = Math.ceil(w / cell) + 1;
      rows = Math.ceil(h / cell) + 1;
      // px per second - same speed on phones and desktop
      speed = 55 * (reduceMotion ? 0.7 : 1);

      const count = Math.min(mobile ? 90 : 170, Math.round((w * h) / (mobile ? 4200 : 6200)));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * speed * 2,
        vy: (Math.random() - 0.5) * speed * 2,
        r: Math.random() * 1.2 + 0.9,
        bright: Math.random() < 0.15,
      }));
    };

    const draw = (move, dt = 0.033) => {
      ctx.clearRect(0, 0, w, h);

      // move + bin into grid
      grid = new Array(cols * rows);
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        if (move) {
          a.x += a.vx * dt;
          a.y += a.vy * dt;
          if (a.x < 0) a.x = w; else if (a.x > w) a.x = 0;
          if (a.y < 0) a.y = h; else if (a.y > h) a.y = 0;
          const mx = a.x - mouse.x, my = a.y - mouse.y, md = mx * mx + my * my;
          if (md < 10000 && md > 1) {
            const f = (1 - md / 10000) * 0.5 / Math.sqrt(md);
            a.x += mx * f;
            a.y += my * f;
          }
        }
        const k = Math.floor(a.y / cell) * cols + Math.floor(a.x / cell);
        (grid[k] || (grid[k] = [])).push(a);
      }

      // lines, batched by alpha bucket (one stroke per bucket)
      const paths = [];
      for (let b = 0; b < BUCKETS; b++) paths.push(new Path2D());
      for (let cy = 0; cy < rows; cy++) {
        for (let cx = 0; cx < cols; cx++) {
          const cellDots = grid[cy * cols + cx];
          if (!cellDots) continue;
          for (let ny = cy; ny <= cy + 1 && ny < rows; ny++) {
            for (let nx = cx - 1; nx <= cx + 1; nx++) {
              if (nx < 0 || nx >= cols || (ny === cy && nx < cx)) continue;
              const other = grid[ny * cols + nx];
              if (!other) continue;
              const same = other === cellDots;
              for (let i = 0; i < cellDots.length; i++) {
                const a = cellDots[i];
                for (let j = same ? i + 1 : 0; j < other.length; j++) {
                  const o = other[j];
                  const dx = a.x - o.x, dy = a.y - o.y, d2 = dx * dx + dy * dy;
                  if (d2 < link2) {
                    const p = paths[Math.min(BUCKETS - 1, Math.floor((1 - d2 / link2) * BUCKETS))];
                    p.moveTo(a.x, a.y);
                    p.lineTo(o.x, o.y);
                  }
                }
              }
            }
          }
        }
      }
      ctx.lineWidth = 0.8;
      for (let b = 0; b < BUCKETS; b++) {
        ctx.strokeStyle = `rgba(${color}, ${0.08 + (b / (BUCKETS - 1)) * 0.32})`;
        ctx.stroke(paths[b]);
      }

      // cursor lines
      if (mouse.x > -999) {
        ctx.strokeStyle = `rgba(${accent}, 0.35)`;
        ctx.beginPath();
        for (let i = 0; i < dots.length; i++) {
          const a = dots[i], dx = a.x - mouse.x, dy = a.y - mouse.y;
          if (dx * dx + dy * dy < 19600) {
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
          }
        }
        ctx.stroke();
      }

      // dots: one batched path + sprites for glowing ones
      ctx.fillStyle = `rgba(${color}, 0.75)`;
      ctx.beginPath();
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        if (a.bright) continue;
        ctx.moveTo(a.x + a.r, a.y);
        ctx.arc(a.x, a.y, a.r, 0, 6.2832);
      }
      ctx.fill();
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        if (a.bright) ctx.drawImage(sprite, a.x - 9, a.y - 9, 18, 18);
      }
    };

    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (t - last < FRAME) return;
      const dt = Math.min((t - last) / 1000, 0.06);
      last = t;
      draw(true, dt);
    };
    const start = () => {
      if (running || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const setMouse = (x, y) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = x - r.left;
      mouse.y = y - r.top;
    };
    const onMove = (e) => setMouse(e.clientX, e.clientY);
    const onTouch = (e) => e.touches[0] && setMouse(e.touches[0].clientX, e.touches[0].clientY);
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    const onVis = () => (document.hidden ? stop() : start());

    build();
    start();

    let t;
    let lastW = parent.clientWidth;
    const ro = new ResizeObserver(() => {
      // ignore mobile address-bar height jitter; rebuild only when width changes
      if (parent.clientWidth === lastW) return;
      lastW = parent.clientWidth;
      clearTimeout(t);
      t = setTimeout(build, 200);
    });
    ro.observe(parent);

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      visible ? start() : stop();
    });
    io.observe(parent);

    parent.addEventListener("mousemove", onMove);
    parent.addEventListener("mouseleave", onLeave);
    parent.addEventListener("touchmove", onTouch, { passive: true });
    parent.addEventListener("touchend", onLeave);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      clearTimeout(t);
      ro.disconnect();
      io.disconnect();
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
      parent.removeEventListener("touchmove", onTouch);
      parent.removeEventListener("touchend", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [color, accent]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 2,
        pointerEvents: "none",
        opacity: 0.9,
      }}
    />
  );
}
