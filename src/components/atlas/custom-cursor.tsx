"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Custom desktop cursor: a small dot that follows instantly + a larger ring
 * that lags with spring physics. Ring expands and label appears when hovering
 * interactive elements. Disabled on touch devices.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [hoverLabel, setHoverLabel] = useState("");
  const dotRef = useRef<HTMLDivElement>(null);
  const enabledRef = useRef(false);

  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);
  const springX = useSpring(ringX, { stiffness: 350, damping: 28, mass: 0.6 });
  const springY = useSpring(ringY, { stiffness: 350, damping: 28, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;
    enabledRef.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(true);
    document.body.classList.add("atlas-custom-cursor");

    const dot = dotRef.current;

    const onMove = (e: MouseEvent) => {
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      if (dot) {
        dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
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

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.body.classList.remove("atlas-custom-cursor");
    };
  }, [ringX, ringY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        style={{ x: springX, y: springY }}
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        animate={{
          width: hovering ? 56 : 28,
          height: hovering ? 56 : 28,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div
          className="w-full h-full rounded-full border flex items-center justify-center"
          style={{
            borderColor: hovering ? "var(--atlas-accent)" : "rgba(242, 239, 230, 0.4)",
            borderWidth: 1,
            transform: "translate(-50%, -50%)",
            backgroundColor: hovering ? "rgba(255, 92, 57, 0.08)" : "transparent",
            transition: "border-color 0.2s, background-color 0.2s",
          }}
        >
          {hoverLabel && (
            <span className="label-mono text-[9px] text-accent">{hoverLabel}</span>
          )}
        </div>
      </motion.div>

      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none w-1 h-1 rounded-full"
        style={{
          backgroundColor: hovering ? "var(--atlas-accent)" : "#F2EFE6",
          transition: "background-color 0.2s",
        }}
      />
    </>
  );
}
