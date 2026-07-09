"use client";

import { motion, useAnimation } from "framer-motion";
import { type LucideIcon } from "lucide-react";
import { useEffect } from "react";

interface AnimatedIconProps {
  icon: LucideIcon;
  color: string;
  size?: number;
  /** Animation style on hover/idle */
  variant?: "pulse" | "wiggle" | "bounce" | "rotate" | "draw" | "tilt";
  className?: string;
  /** If true, plays continuously; otherwise only on hover */
  continuous?: boolean;
}

const idleAnim = {
  pulse: {
    scale: [1, 1.08, 1],
    transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" as const },
  },
  wiggle: {
    rotate: [0, -8, 8, -4, 0],
    transition: { duration: 1.6, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" as const },
  },
  bounce: {
    y: [0, -3, 0],
    transition: { duration: 1.8, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" as const },
  },
  rotate: {
    rotate: 360,
    transition: { duration: 12, repeat: Infinity, ease: "linear" as const },
  },
  draw: {
    pathLength: [0, 1],
    opacity: [0.5, 1],
    transition: { duration: 2, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" as const },
  },
  tilt: {
    rotate: [0, 6, 0, -6, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const },
  },
};

const hoverAnim = {
  pulse: { scale: 1.15 },
  wiggle: { rotate: 12 },
  bounce: { y: -6 },
  rotate: { rotate: 45 },
  draw: { scale: 1.1 },
  tilt: { rotate: 8 },
};

export default function AnimatedIcon({
  icon: Icon,
  color,
  size = 24,
  variant = "pulse",
  className = "",
  continuous = false,
}: AnimatedIconProps) {
  const controls = useAnimation();

  useEffect(() => {
    if (continuous) {
      controls.start(idleAnim[variant]);
    } else {
      controls.start({ rotate: 0, scale: 1, y: 0, opacity: 1 });
    }
    return () => {
      controls.stop();
    };
  }, [continuous, variant, controls]);

  return (
    <motion.div
      animate={controls}
      whileHover={hoverAnim[variant]}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={`inline-flex items-center justify-center ${className}`}
      style={{ color }}
    >
      <Icon size={size} strokeWidth={2} />
    </motion.div>
  );
}
