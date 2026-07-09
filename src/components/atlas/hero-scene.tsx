"use client";

import { motion } from "framer-motion";

/**
 * CSS-based hero visual — replaces the WebGL Three.js scene.
 * Same aesthetic (floating island + orbiting cards) but uses CSS transforms
 * and Framer Motion instead of WebGL. Zero GPU memory overhead.
 */
export default function HeroScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-accent/[0.12] blur-[100px] animate-pulse" />
      </div>

      {/* Orbit rings — CSS */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] rounded-full border border-foreground/10 animate-spin-slow"
          style={{ animationDuration: "30s" }}
        />
        <div
          className="absolute w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] rounded-full border border-accent/15 animate-spin-slow"
          style={{ animationDuration: "45s", animationDirection: "reverse" }}
        />
        <div
          className="absolute w-[480px] h-[480px] sm:w-[580px] sm:h-[580px] rounded-full border border-foreground/5 animate-spin-slow"
          style={{ animationDuration: "60s" }}
        />
      </div>

      {/* Central island — CSS sphere with glow */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10"
      >
        {/* Glow halo */}
        <div className="absolute inset-0 rounded-full bg-accent/30 blur-2xl scale-150" />

        {/* Core sphere */}
        <div
          className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, #2A1F2E 0%, #1A1924 40%, #08070C 100%)",
            boxShadow:
              "inset -10px -10px 30px rgba(0,0,0,0.5), inset 10px 10px 30px rgba(255,92,57,0.15), 0 0 60px rgba(255,92,57,0.2)",
          }}
        >
          {/* Inner glow */}
          <div
            className="absolute inset-4 rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(255,92,57,0.2) 0%, transparent 70%)",
            }}
          />

          {/* Top crystal */}
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-8 left-1/2 -translate-x-1/2"
          >
            <div
              className="w-10 h-10 sm:w-12 sm:h-12 rotate-45"
              style={{
                background: "linear-gradient(135deg, #F2EFE6 0%, #FF5C39 100%)",
                boxShadow: "0 0 30px rgba(255,92,57,0.5)",
                clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
              }}
            />
          </motion.div>
        </div>

        {/* Glow ring around island */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 sm:w-56 sm:h-56 rounded-full border-2 border-accent/40"
          style={{ boxShadow: "0 0 20px rgba(255,92,57,0.3)" }}
        />
      </motion.div>

      {/* Orbiting cards — CSS positioned with Framer Motion */}
      {ORBIT_CARDS.map((card, i) => (
        <OrbitCard key={i} {...card} index={i} />
      ))}

      {/* Floating particles — CSS */}
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            background: p.color,
            left: `${p.x}%`,
            top: `${p.y}%`,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

const ORBIT_CARDS = [
  { label: "designer", color: "#FF5C39", angle: 0, radius: 160 },
  { label: "engineer", color: "#F2EFE6", angle: 120, radius: 160 },
  { label: "founder", color: "#FF5C39", angle: 240, radius: 160 },
];

const PARTICLES = [
  { x: 15, y: 30, size: 3, color: "#FF5C39", opacity: 0.6, duration: 4, delay: 0 },
  { x: 80, y: 20, size: 2, color: "#F2EFE6", opacity: 0.5, duration: 5, delay: 0.5 },
  { x: 25, y: 75, size: 2.5, color: "#F2EFE6", opacity: 0.4, duration: 4.5, delay: 1 },
  { x: 70, y: 80, size: 3, color: "#FF5C39", opacity: 0.5, duration: 5.5, delay: 1.5 },
  { x: 50, y: 15, size: 2, color: "#F2EFE6", opacity: 0.3, duration: 4, delay: 2 },
  { x: 90, y: 50, size: 2.5, color: "#FF5C39", opacity: 0.4, duration: 5, delay: 2.5 },
  { x: 10, y: 55, size: 2, color: "#F2EFE6", opacity: 0.35, duration: 4.5, delay: 3 },
];

function OrbitCard({
  label,
  color,
  angle,
  radius,
  index,
}: {
  label: string;
  color: string;
  angle: number;
  radius: number;
  index: number;
}) {
  return (
    <motion.div
      className="absolute z-20"
      style={{
        left: "50%",
        top: "50%",
      }}
      animate={{
        rotate: 360,
      }}
      transition={{
        duration: 25,
        repeat: Infinity,
        ease: "linear",
        delay: index * 0.5,
      }}
    >
      <div
        style={{
          transform: `rotate(${angle}deg) translateX(${radius}px) rotate(-${angle}deg)`,
        }}
        className="relative"
      >
        <motion.div
          animate={{
            y: [0, -6, 0],
            rotate: [0, 3, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: index * 0.3,
            ease: "easeInOut",
          }}
          className="relative"
        >
          {/* Card body */}
          <div
            className="w-24 h-16 sm:w-28 sm:h-18 rounded-lg p-2 flex flex-col justify-between"
            style={{
              background: "rgba(8, 7, 12, 0.9)",
              border: `1px solid ${color}33`,
              boxShadow: `0 0 20px ${color}22, 0 4px 12px rgba(0,0,0,0.5)`,
              backdropFilter: "blur(8px)",
            }}
          >
            {/* Top glow strip */}
            <div
              className="h-1 rounded-full w-3/4"
              style={{ background: color, boxShadow: `0 0 8px ${color}` }}
            />
            {/* Content lines */}
            <div className="space-y-1">
              <div className="h-0.5 rounded-full bg-foreground/40 w-full" />
              <div className="h-0.5 rounded-full bg-foreground/25 w-2/3" />
              <div className="h-0.5 rounded-full bg-foreground/15 w-1/2" />
            </div>
          </div>

          {/* Label */}
          <div
            className="absolute -bottom-5 left-1/2 -translate-x-1/2 label-mono whitespace-nowrap"
            style={{ color, fontSize: "8px" }}
          >
            {label}
          </div>

          {/* Glow trail */}
          <div
            className="absolute inset-0 rounded-lg blur-md -z-10"
            style={{ background: `${color}11` }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
