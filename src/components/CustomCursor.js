"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    // skip touch / no-hover devices
    if (!window.matchMedia("(hover: hover)").matches) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const onMove = (e) => {
      ring.style.visibility = dot.style.visibility = "visible";
      // ring lags behind via the CSS transition; dot sits exactly on the pointer
      ring.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    };
    const onDown = () => dot.classList.add("custom-cursor__dot--down");
    const onUp = () => dot.classList.remove("custom-cursor__dot--down");
    const onLeave = () => {
      ring.style.visibility = dot.style.visibility = "hidden";
    };

    // event delegation: also works for links/buttons added later (routes, modals)
    const onOver = (e) => {
      const interactive = !!e.target.closest?.(
        "a, button, input, textarea, select, [role='button']"
      );
      ring.classList.toggle("custom-cursor__ring--hover", interactive);
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor__ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor__dot" aria-hidden="true" />
    </>
  );
}
