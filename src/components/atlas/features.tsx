"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import {
  Wand2,
  LayoutTemplate,
  BarChart3,
  Globe,
  Palette,
  Zap,
} from "lucide-react";
import { Reveal, StaggerGroup, staggerItem } from "./reveal";
import AnimatedIcon from "./animated-icon";

interface Feature {
  icon: typeof Wand2;
  title: string;
  desc: string;
  color: string;
  variant: "pulse" | "wiggle" | "bounce" | "rotate" | "tilt";
}

const FEATURES: Feature[] = [
  {
    icon: Wand2,
    title: "AI generation",
    desc: "Describe your work in a sentence. Atlas drafts your headline, about, projects, and CTA in the voice of a senior copywriter — not a template.",
    color: "#7C3AED",
    variant: "wiggle",
  },
  {
    icon: LayoutTemplate,
    title: "240+ templates",
    desc: "From minimal editorial to bold grid, every template adapts to your content. Switch layouts without re-writing a single line of copy.",
    color: "#06B6D4",
    variant: "pulse",
  },
  {
    icon: BarChart3,
    title: "Live analytics",
    desc: "See who's viewing your portfolio, which projects they linger on, and where they drop off. Real-time, privacy-first, no cookies.",
    color: "#EC4899",
    variant: "bounce",
  },
  {
    icon: Globe,
    title: "Custom domains",
    desc: "Ship to yourname.design, .dev, or .io in two clicks. SSL, CDN, and SEO meta tags are wired up the moment you hit publish.",
    color: "#F59E0B",
    variant: "rotate",
  },
  {
    icon: Palette,
    title: "Theme engine",
    desc: "Every palette, type pair, and motion preset is themeable. Drag a single slider and watch the entire site recolor in real time.",
    color: "#10B981",
    variant: "tilt",
  },
  {
    icon: Zap,
    title: "1-second deploys",
    desc: "Atlas ships to a global edge network. From draft to live in under a second — no build step, no waiting, no broken preview links.",
    color: "#A78BFA",
    variant: "pulse",
  },
];

function TiltCard({ feature }: { feature: Feature }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0px)";
  };

  return (
    <motion.div variants={staggerItem} className="perspective-1000">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="preserve-3d relative h-full p-6 sm:p-7 rounded-2xl glass-card transition-transform duration-300 ease-out group cursor-default"
        style={{
          background: `radial-gradient(circle at var(--mx, 50%) var(--my, 50%), ${feature.color}1f 0%, transparent 60%), linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 100%)`,
        }}
      >
        {/* Inner glow border on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            boxShadow: `inset 0 0 0 1px ${feature.color}55, 0 0 30px ${feature.color}22`,
          }}
        />

        <div className="flex items-center justify-between mb-5">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105"
            style={{
              background: `linear-gradient(135deg, ${feature.color}, ${feature.color}99)`,
              boxShadow: `0 0 24px ${feature.color}55`,
            }}
          >
            <AnimatedIcon
              icon={feature.icon}
              color="#fff"
              size={22}
              variant={feature.variant}
            />
          </div>
          {/* Corner dot */}
          <div
            className="w-2 h-2 rounded-full transition-transform duration-300 group-hover:scale-150"
            style={{ background: feature.color, boxShadow: `0 0 10px ${feature.color}` }}
          />
        </div>

        <h3
          className="text-h3 mb-2 transition-colors"
          style={{ color: feature.color }}
        >
          {feature.title}
        </h3>
        <p className="text-body text-foreground/65 leading-relaxed">
          {feature.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative py-[var(--space-section)]">
      <div className="container mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-5">
            <span className="text-xs font-medium text-foreground/80 tracking-wide">
              Capabilities
            </span>
          </div>
          <h2 className="text-h2">
            Everything a senior design team
            <br className="hidden sm:block" /> would do for you.{" "}
            <span className="text-gradient-cyan">In one tool.</span>
          </h2>
          <p className="mt-5 text-lead text-foreground/65">
            Atlas collapses the gap between "I should update my portfolio" and
            "I just shipped my portfolio." Six core capabilities, working
            together in real time.
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {FEATURES.map((f) => (
            <TiltCard key={f.title} feature={f} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
