import { useEffect, useRef } from "react";

/**
 * Renders a custom racing-style cursor (dot + lagging ring).
 * Automatically grows / changes color when hovering interactive elements.
 * No-ops gracefully on touch devices.
 */
export default function useCustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const dot = document.createElement("div");
    dot.className = "cursor";
    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    document.body.appendChild(dot);
    document.body.appendChild(ring);
    dotRef.current = dot;
    ringRef.current = ring;

    let mx = -100, my = -100, rx = -100, ry = -100;
    let raf;

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top = my + "px";

      const target = e.target;
      const interactive = target.closest && target.closest("a, button, [role='button'], .interactive-cursor");
      dot.classList.toggle("hover", !!interactive);
      ring.classList.toggle("hover", !!interactive);
    };

    const animate = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      raf = requestAnimationFrame(animate);
    };

    const onLeave = () => { dot.style.opacity = "0"; ring.style.opacity = "0"; };
    const onEnter = () => { dot.style.opacity = "1"; ring.style.opacity = "1"; };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    animate();

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
      dot.remove();
      ring.remove();
    };
  }, []);
}
