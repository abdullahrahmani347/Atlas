"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "./reveal";

interface Capability {
  n: string;
  title: string;
  /** Strong claim — opinionated */
  claim: string;
  /** Detail shown on hover/desktop */
  detail: string;
}

const CAPABILITIES: Capability[] = [
  {
    n: "01",
    title: "Drafting",
    claim: "Writes like the senior you couldn't afford to hire.",
    detail:
      "Atlas drafts your headline, about, project list, and CTA in the voice of a senior copywriter. Not a template. Not a fill-in-the-blank. Real sentences, written for you, about the work you actually did.",
  },
  {
    n: "02",
    title: "Layout",
    claim: "240 templates, all designed by humans who hate templates.",
    detail:
      "From editorial single-column to bold grid — every layout adapts to your content. Switch templates and your copy reformats without re-writing. We surveyed 4,000 portfolios to find the patterns that actually convert.",
  },
  {
    n: "03",
    title: "Analytics",
    claim: "Tells you who read your work and where they stopped.",
    detail:
      "Real-time, privacy-first, no cookies. See which projects recruiters linger on, which sections make them bounce, and which links they actually click. Then act on it without a dashboard certification.",
  },
  {
    n: "04",
    title: "Domains",
    claim: "Ships to yourname.design in the time it takes to spell it.",
    detail:
      "Two clicks to a custom domain. SSL, CDN, SEO meta tags, OG images, structured data — wired up the moment you hit publish. Not a checklist. Not an upsell. Just done.",
  },
  {
    n: "05",
    title: "Theming",
    claim: "Every pixel responsive to one slider.",
    detail:
      "Drag the radius slider. Watch the entire site reshape. Drag the type slider. Watch every heading recalculate. Theming that feels like a tool, not a settings page.",
  },
  {
    n: "06",
    title: "Shipping",
    claim: "From draft to live in under a second. Actually.",
    detail:
      "Atlas deploys to a global edge network. No build step. No preview link that breaks. Edit your site at 2am, hit save, and your recruiter sees the new version at 9am. That's the whole promise.",
  },
];

function CapabilityRow({ cap, index }: { cap: Capability; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Reveal delay={index * 0.05}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative grid grid-cols-12 gap-4 sm:gap-6 py-6 sm:py-8 border-t border-border cursor-default transition-colors"
        style={{
          borderColor: hovered ? "rgba(255, 92, 57, 0.25)" : "rgba(242, 239, 230, 0.08)",
        }}
      >
        {/* Hover wash */}
        <div
          className="absolute inset-0 -z-10 transition-opacity duration-500"
          style={{
            opacity: hovered ? 1 : 0,
            background:
              "linear-gradient(90deg, rgba(255, 92, 57, 0.05) 0%, transparent 60%)",
          }}
        />

        {/* Number */}
        <div className="col-span-2 sm:col-span-1">
          <span
            className="label-mono transition-colors duration-300"
            style={{ color: hovered ? "var(--atlas-accent)" : "rgba(242, 239, 230, 0.4)" }}
          >
            {cap.n}
          </span>
        </div>

        {/* Title */}
        <div className="col-span-10 sm:col-span-3">
          <h3 className="text-h3 transition-colors duration-300" style={{ color: hovered ? "var(--atlas-accent)" : "#F2EFE6" }}>
            {cap.title}
          </h3>
        </div>

        {/* Claim + detail */}
        <div className="col-span-12 sm:col-span-7 sm:col-start-6 lg:col-start-6">
          <p className="text-lead text-foreground/85 leading-snug">
            {cap.claim}
          </p>
          <motion.p
            initial={false}
            animate={{
              height: hovered ? "auto" : 0,
              opacity: hovered ? 1 : 0,
              marginTop: hovered ? 12 : 0,
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden text-body text-foreground/60 max-w-xl"
          >
            {cap.detail}
          </motion.p>
        </div>

        {/* Arrow on hover — desktop */}
        <div className="hidden lg:flex col-span-1 items-start justify-end pt-1.5">
          <motion.span
            animate={{ x: hovered ? 0 : -8, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-accent"
          >
            →
          </motion.span>
        </div>
      </div>
    </Reveal>
  );
}

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative py-[var(--space-section)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section header — editorial */}
        <div className="grid lg:grid-cols-12 gap-6 mb-12 sm:mb-16">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="label-mono text-accent">01 / Capabilities</span>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <h2 className="text-h2 max-w-2xl">
                Six things a senior design team would do for you.{" "}
                <span className="em-serif text-foreground/50">Atlas does all six before lunch.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        {/* Capabilities list */}
        <div className="border-b border-border">
          {CAPABILITIES.map((c, i) => (
            <CapabilityRow key={c.n} cap={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
