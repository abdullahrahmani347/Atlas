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

interface Feature {
  icon: React.ElementType;
  title: string;
  desc: string;
  color: string;
  glow: string;
}

const FEATURES: Feature[] = [
  {
    icon: Wand2,
    title: "AI generation",
    desc: "Describe your work in a sentence. Atlas drafts your headline, about, projects, and CTA in the voice of a senior copywriter — not a template.",
    color: "#7C3AED",
    glow: "glow-violet",
  },
  {
    icon: LayoutTemplate,
    title: "240+ templates",
    desc: "From minimal editorial to bold grid, every template adapts to your content. Switch layouts without re-writing a single line of copy.",
    color: "#06B6D4",
    glow: "glow-cyan",
  },
  {
    icon: BarChart3,
    title: "Live analytics",
    desc: "See who's viewing your portfolio, which projects they linger on, and where they drop off. Real-time, privacy-first, no cookies.",
    color: "#EC4899",
    glow: "glow-pink",
  },
  {
    icon: Globe,
    title: "Custom domains",
    desc: "Ship to yourname.design, .dev, or .io in two clicks. SSL, CDN, and SEO meta tags are wired up the moment you hit publish.",
    color: "#F59E0B",
    glow: "glow-violet",
  },
  {
    icon: Palette,
    title: "Theme engine",
    desc: "Every palette, type pair, and motion preset is themeable. Drag a single slider and watch the entire site recolor in real time.",
    color: "#10B981",
    glow: "glow-cyan",
  },
  {
    icon: Zap,
    title: "1-second deploys",
    desc: "Atlas ships to a global edge network. From draft to live in under a second — no build step, no waiting, no broken preview links.",
    color: "#A78BFA",
    glow: "glow-pink",
  },
];

function TiltCard({ feature, index }: { feature: Feature; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = feature.icon;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-6px)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0px)";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="perspective-1000"
    >
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="preserve-3d relative h-full p-6 rounded-2xl glass transition-transform duration-200 ease-out group cursor-pointer"
        style={{
          background: `radial-gradient(circle at var(--mx, 50%) var(--my, 50%), ${feature.color}22 0%, transparent 60%), rgba(255,255,255,0.04)`,
        }}
      >
        {/* Glow border on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            boxShadow: `inset 0 0 0 1px ${feature.color}66, 0 0 30px ${feature.color}33`,
          }}
        />

        <div
          className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
          style={{
            background: `linear-gradient(135deg, ${feature.color}, ${feature.color}99)`,
            boxShadow: `0 0 25px ${feature.color}66`,
          }}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>

        <h3 className="text-xl font-semibold mb-2" style={{ color: feature.color }}>
          {feature.title}
        </h3>
        <p className="text-sm text-foreground/65 leading-relaxed">
          {feature.desc}
        </p>

        {/* Corner accent */}
        <div
          className="absolute top-4 right-4 w-2 h-2 rounded-full transition-transform group-hover:scale-150"
          style={{ background: feature.color, boxShadow: `0 0 10px ${feature.color}` }}
        />
      </div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-5">
            <span className="text-xs font-medium text-foreground/80">Capabilities</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Everything a senior design team
            <br />
            would do for you.{" "}
            <span className="text-gradient-cyan">In one tool.</span>
          </h2>
          <p className="mt-5 text-lg text-foreground/65">
            Atlas collapses the gap between "I should update my portfolio" and
            "I just shipped my portfolio." Six core capabilities, working
            together in real time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <TiltCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
