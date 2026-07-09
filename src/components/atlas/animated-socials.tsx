"use client";

import { motion } from "framer-motion";
import { type Variants } from "framer-motion";

type IconKey = "x" | "github" | "linkedin";

const PATHS: Record<IconKey, string> = {
  x: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  github:
    "M12 0C5.374 0 0 5.373 0 12 0 17.302 3.438 21.8 8.207 23.387c.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z",
};

const LABELS: Record<IconKey, string> = {
  x: "X (Twitter)",
  github: "GitHub",
  linkedin: "LinkedIn",
};

const containerVariants: Variants = {
  idle: {},
  hover: {},
};

const ringVariants: Variants = {
  idle: { rotate: 0, opacity: 0, scale: 0.8 },
  hover: {
    rotate: 360,
    opacity: 1,
    scale: 1,
    transition: {
      rotate: { duration: 4, repeat: Infinity, ease: "linear" },
      opacity: { duration: 0.3 },
      scale: { duration: 0.3 },
    },
  },
};

const fillVariants: Variants = {
  idle: { scale: 1, fill: "rgba(255,255,255,0.6)" },
  hover: {
    scale: 1.12,
    fill: "#ffffff",
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

const strokeVariants: Variants = {
  idle: { pathLength: 0, opacity: 0 },
  hover: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      opacity: { duration: 0.2 },
    },
  },
};

function AnimatedSocialIcon({ icon, href }: { icon: IconKey; href: string }) {
  const path = PATHS[icon];
  const label = LABELS[icon];

  return (
    <motion.a
      href={href}
      aria-label={label}
      initial="idle"
      whileHover="hover"
      whileTap={{ scale: 0.92 }}
      variants={containerVariants}
      className="relative w-10 h-10 rounded-xl flex items-center justify-center overflow-visible"
    >
      {/* Rotating conic gradient ring — visible on hover */}
      <motion.div
        variants={ringVariants}
        className="absolute -inset-[2px] rounded-[14px]"
        style={{
          background:
            "conic-gradient(from 0deg, #7C3AED, #06B6D4, #EC4899, #F59E0B, #7C3AED)",
        }}
      />
      {/* Inner background (always visible) */}
      <div className="absolute inset-0 rounded-xl glass" />
      {/* Inner darker core (revealed on hover to make the ring pop) */}
      <div className="absolute inset-[1px] rounded-[11px] bg-[#0a0a1f]/90" />

      {/* Icon */}
      <motion.svg
        viewBox="0 0 24 24"
        className="relative w-4 h-4"
        style={{ overflow: "visible" }}
      >
        {/* Filled icon (always visible) */}
        <motion.path
          d={path}
          variants={fillVariants}
          style={{ transformOrigin: "12px 12px" }}
        />
        {/* Stroked overlay — draws on hover */}
        <motion.path
          d={path}
          fill="none"
          stroke="#22D3EE"
          strokeWidth={0.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={strokeVariants}
          style={{ filter: "drop-shadow(0 0 3px rgba(34, 211, 238, 0.8))" }}
        />
      </motion.svg>
    </motion.a>
  );
}

export default function AnimatedSocials() {
  return (
    <div className="flex items-center gap-3 mt-5">
      <AnimatedSocialIcon icon="x" href="#" />
      <AnimatedSocialIcon icon="github" href="#" />
      <AnimatedSocialIcon icon="linkedin" href="#" />
    </div>
  );
}
