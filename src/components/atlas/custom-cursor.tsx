"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [hoverLabel, setHoverLabel] = useState("");
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(true);
    document.body.classList.add("atlas-custom-cursor");

    let rafId: number;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      const el = e.target as HTMLElement;
      const interactive = el.closest(
        'a, button, [role="button"], input, textarea, [data-cursor]'
      );
      if (interactive) {
        setHovering(true);
        const label = interactive.getAttribute("data-cursor");
        setHoverLabel(label ?? "");
      } else {
        setHovering(false);
        setHoverLabel("");
      }
    };

    // Smooth ring follow with RAF
    const animate = () => {
      currentX += (targetX - currentX) * 0.15;
      currentY += (targetY - currentY) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
      document.body.classList.remove("atlas-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full border flex items-center justify-center transition-[width,height,border-color,background-color] duration-200"
        style={{
          width: hovering ? 56 : 28,
          height: hovering ? 56 : 28,
          borderColor: hovering ? "var(--atlas-accent)" : "rgba(242, 239, 230, 0.4)",
          borderWidth: 1,
          backgroundColor: hovering ? "rgba(255, 92, 57, 0.08)" : "transparent",
        }}
      >
        {hoverLabel && (
          <span className="label-mono text-[9px] text-accent">{hoverLabel}</span>
        )}
      </div>

      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none w-1 h-1 rounded-full transition-[background-color] duration-200"
        style={{
          backgroundColor: hovering ? "var(--atlas-accent)" : "#F2EFE6",
        }}
      />
    </>
  );
}
