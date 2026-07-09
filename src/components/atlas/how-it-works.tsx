"use client";

import { motion } from "framer-motion";
import { MessageSquare, Cpu, Rocket } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: MessageSquare,
    title: "Describe",
    desc: "Tell Atlas what you do in plain language. Your role, your strongest project, what you want next. No forms, no questionnaires, no file uploads required to get started.",
    accent: "#7C3AED",
    sample: "I'm a senior product designer. 8 years. Shipped the redesign that lifted activation 34% at a Series B SaaS. Looking for staff roles at AI-first startups.",
  },
  {
    n: "02",
    icon: Cpu,
    title: "Generate",
    desc: "Atlas drafts your hero copy, about, project list, and CTA in seconds. It picks a layout, wires typography, sets spacing, and renders a live preview you can edit in place.",
    accent: "#06B6D4",
    sample: "Atlas generates 3 layout variants + 12 sections of copy, all editable inline.",
  },
  {
    n: "03",
    icon: Rocket,
    title: "Publish",
    desc: "One click ships to a custom domain on a global edge network. SSL, SEO meta, OG images, and analytics are wired up automatically. Edit any time, changes go live instantly.",
    accent: "#EC4899",
    sample: "yourname.design — live in 1.2 seconds after you hit Publish.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-24 sm:py-32">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-atlas-violet/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-atlas-cyan/10 blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-5">
            <span className="text-xs font-medium text-foreground/80">Three steps</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            From a sentence
            <br />
            to a{" "}
            <span className="text-gradient-violet">live portfolio</span>.
          </h2>
          <p className="mt-5 text-lg text-foreground/65">
            No design tools. No copy doc. No deployment setup. Atlas is the
            whole pipeline, end to end.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-atlas-violet/40 to-transparent" />

          <div className="grid lg:grid-cols-3 gap-8">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="relative perspective-1000"
                >
                  <div
                    className="preserve-3d relative h-full p-7 rounded-3xl glass group hover:bg-white/[0.06] transition-colors"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Number badge */}
                    <div className="flex items-start justify-between mb-6">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-6"
                        style={{
                          background: `linear-gradient(135deg, ${step.accent}, ${step.accent}99)`,
                          boxShadow: `0 0 30px ${step.accent}55`,
                        }}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <span
                        className="text-5xl font-bold opacity-20"
                        style={{ color: step.accent }}
                      >
                        {step.n}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold mb-3" style={{ color: step.accent }}>
                      {step.title}
                    </h3>
                    <p className="text-sm text-foreground/70 leading-relaxed mb-5">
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
                        className="text-[10px] uppercase tracking-wider mb-1.5"
                        style={{ color: step.accent }}
                      >
                        {step.title === "Describe" ? "You say" : step.title === "Generate" ? "Atlas does" : "Atlas ships"}
                      </div>
                      "{step.sample}"
                    </div>
                  </div>

                  {/* Arrow between cards */}
                  {i < STEPS.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-4 z-20 w-8 h-8 -translate-y-1/2 items-center justify-center">
                      <div
                        className="w-2 h-2 rounded-full animate-pulse"
                        style={{ background: step.accent, boxShadow: `0 0 12px ${step.accent}` }}
                      />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
