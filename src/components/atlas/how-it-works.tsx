"use client";

import { motion } from "framer-motion";
import { MessageSquare, Cpu, Rocket } from "lucide-react";
import { Reveal, staggerItem, staggerContainer } from "./reveal";
import AnimatedIcon from "./animated-icon";

const STEPS = [
  {
    n: "01",
    icon: MessageSquare,
    title: "Describe",
    desc: "Tell Atlas what you do in plain language. Your role, your strongest project, what you want next. No forms, no questionnaires, no file uploads required to get started.",
    accent: "#7C3AED",
    variant: "wiggle" as const,
    sample: "I'm a senior product designer. 8 years. Shipped the redesign that lifted activation 34% at a Series B SaaS. Looking for staff roles at AI-first startups.",
    quoteLabel: "You say",
  },
  {
    n: "02",
    icon: Cpu,
    title: "Generate",
    desc: "Atlas drafts your hero copy, about, project list, and CTA in seconds. It picks a layout, wires typography, sets spacing, and renders a live preview you can edit in place.",
    accent: "#06B6D4",
    variant: "rotate" as const,
    sample: "Atlas generates 3 layout variants + 12 sections of copy, all editable inline.",
    quoteLabel: "Atlas does",
  },
  {
    n: "03",
    icon: Rocket,
    title: "Publish",
    desc: "One click ships to a custom domain on a global edge network. SSL, SEO meta, OG images, and analytics are wired up automatically. Edit any time, changes go live instantly.",
    accent: "#EC4899",
    variant: "bounce" as const,
    sample: "yourname.design — live in 1.2 seconds after you hit Publish.",
    quoteLabel: "Atlas ships",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-[var(--space-section)]">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-atlas-violet/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-atlas-cyan/10 blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <Reveal className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-5">
            <span className="text-xs font-medium text-foreground/80 tracking-wide">
              Three steps
            </span>
          </div>
          <h2 className="text-h2">
            From a sentence
            <br className="hidden sm:block" /> to a{" "}
            <span className="text-gradient-violet">live portfolio</span>.
          </h2>
          <p className="mt-5 text-lead text-foreground/65">
            No design tools. No copy doc. No deployment setup. Atlas is the
            whole pipeline, end to end.
          </p>
        </Reveal>

        {/* Desktop: horizontal connecting line */}
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-[8%] right-[8%] h-px bg-gradient-to-r from-transparent via-atlas-violet/40 to-transparent" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid lg:grid-cols-3 gap-5 lg:gap-6"
          >
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div key={step.n} variants={staggerItem} className="relative">
                  <div className="preserve-3d relative h-full p-6 sm:p-7 rounded-3xl glass-card group hover:bg-white/[0.055] transition-colors duration-300">
                    {/* Number badge + icon */}
                    <div className="flex items-start justify-between mb-6">
                      <motion.div
                        whileHover={{ scale: 1.08, rotate: 4 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        className="w-14 h-14 rounded-2xl flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${step.accent}, ${step.accent}99)`,
                          boxShadow: `0 0 28px ${step.accent}55`,
                        }}
                      >
                        <AnimatedIcon
                          icon={Icon}
                          color="#fff"
                          size={26}
                          variant={step.variant}
                          continuous
                        />
                      </motion.div>
                      <span
                        className="text-5xl font-display font-bold opacity-20"
                        style={{ color: step.accent }}
                      >
                        {step.n}
                      </span>
                    </div>

                    <h3
                      className="text-h3 mb-3"
                      style={{ color: step.accent }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-body text-foreground/70 leading-relaxed mb-5">
                      {step.desc}
                    </p>

                    {/* Sample quote */}
                    <div
                      className="rounded-xl p-4 text-xs font-mono leading-relaxed border"
                      style={{
                        background: `${step.accent}11`,
                        borderColor: `${step.accent}33`,
                        color: "#ffffffcc",
                      }}
                    >
                      <div
                        className="text-[10px] uppercase tracking-[0.18em] mb-1.5 font-sans font-semibold"
                        style={{ color: step.accent }}
                      >
                        {step.quoteLabel}
                      </div>
                      "{step.sample}"
                    </div>
                  </div>

                  {/* Arrow dot between cards — desktop only */}
                  {i < STEPS.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-3 z-20 w-6 h-6 -translate-y-1/2 items-center justify-center">
                      <div
                        className="w-2 h-2 rounded-full animate-pulse"
                        style={{
                          background: step.accent,
                          boxShadow: `0 0 14px ${step.accent}`,
                        }}
                      />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
