"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight floating-dots network (constellation) background.
 * Zero dependencies: a single <canvas>, ~2KB, pauses when off-screen / tab hidden,
 * scales dot count to screen size and respects prefers-reduced-motion.
 */
export default function ParticleNetwork({
  color = "134, 239, 172", // light green (rgb) - matches theme --primary-color-light
  accent = "255, 255, 255",
  linkDistance = 130,
  density = 4700, // px² per dot (higher = fewer dots)
  maxDots = 180,
  speed = 0.35,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1, dots = [], raf = 0, running = false, visible = true;
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(maxDots, Math.round((w * h) / density));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * speed * 2,
        vy: (Math.random() - 0.5) * speed * 2,
        r: Math.random() * 1.4 + 0.8,
        bright: Math.random() < 0.18, // a few glowing dots for depth
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const ld2 = linkDistance * linkDistance;

      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        if (!reduceMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < -10) a.x = w + 10; else if (a.x > w + 10) a.x = -10;
          if (a.y < -10) a.y = h + 10; else if (a.y > h + 10) a.y = -10;
          // gentle push away from cursor
          const mx = a.x - mouse.x, my = a.y - mouse.y, md = mx * mx + my * my;
          if (md < 14400 && md > 1) {
            const f = (1 - md / 14400) * 0.6;
            a.x += (mx / Math.sqrt(md)) * f;
            a.y += (my / Math.sqrt(md)) * f;
          }
        }

        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < ld2) {
            ctx.strokeStyle = `rgba(${color}, ${(1 - d2 / ld2) * 0.38})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // lines to cursor
        const cx = a.x - mouse.x, cy = a.y - mouse.y, cd2 = cx * cx + cy * cy;
        if (cd2 < 25600) {
          ctx.strokeStyle = `rgba(${accent}, ${(1 - cd2 / 25600) * 0.45})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.bright ? a.r + 0.8 : a.r, 0, Math.PI * 2);
        if (a.bright) {
          ctx.shadowColor = `rgba(${color}, 0.9)`;
          ctx.shadowBlur = 10;
          ctx.fillStyle = `rgba(${accent}, 0.95)`;
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle = `rgba(${color}, 0.7)`;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduceMotion || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    const onVis = () => (document.hidden ? stop() : start());

    build();
    if (reduceMotion) draw(); else start();

    let t;
    const ro = new ResizeObserver(() => {
      clearTimeout(t);
      t = setTimeout(() => { build(); if (reduceMotion) draw(); }, 150);
    });
    ro.observe(parent);

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      visible ? start() : stop();
    });
    io.observe(parent);

    parent.addEventListener("mousemove", onMove);
    parent.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      clearTimeout(t);
      ro.disconnect();
      io.disconnect();
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [color, accent, linkDistance, density, maxDots, speed]);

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
