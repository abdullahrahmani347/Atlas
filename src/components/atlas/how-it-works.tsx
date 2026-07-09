"use client";

import { motion } from "framer-motion";
import { Reveal } from "./reveal";

const STEPS = [
  {
    n: "i.",
    title: "You describe the work. Plainly.",
    body: "No forms. No questionnaires. No file uploads. Just tell Atlas what you do, in the words you'd use at a bar. \"I'm a senior product designer. 8 years. Shipped the redesign that lifted activation 34%.\" That's enough. Atlas takes it from there.",
    sample: "I'm a senior product designer. 8 years. Shipped the redesign that lifted activation 34% at a Series B SaaS. Looking for staff roles at AI-first startups.",
    sampleLabel: "what you type",
  },
  {
    n: "ii.",
    title: "Atlas drafts. Then redrafts. Then redrafts.",
    body: "Three layout variants. Twelve sections of copy. Every word chosen for a reason — your reason, the one you just described. Not the median reason of a thousand portfolios. Atlas edits inline, so if you hate a line, change it. The site updates as you type.",
    sample: "Atlas generates 3 layout variants + 12 sections of copy, all editable inline.",
    sampleLabel: "what atlas does",
  },
  {
    n: "iii.",
    title: "You publish. To a domain that's actually yours.",
    body: "One click ships to yourname.design on a global edge network. SSL, SEO, OG images, structured data — wired up automatically. Edit at 2am, recruiters see it at 9am. The promise of \"ship fast\" without the eight-hour build step.",
    sample: "yourname.design — live in 1.2 seconds after you hit publish.",
    sampleLabel: "what ships",
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="relative py-[var(--space-section)] border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section header */}
        <div className="grid lg:grid-cols-12 gap-6 mb-16 sm:mb-20">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="label-mono text-accent">02 / Process</span>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <h2 className="text-h2 max-w-2xl">
                Three moves.{" "}
                <span className="em-serif text-foreground/50">None of them involve a build step.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        {/* Steps — editorial essay layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.1} className="lg:col-span-4">
              <div className="relative">
                {/* Roman numeral — large serif */}
                <div className="font-serif text-accent text-5xl mb-6 leading-none">
                  {step.n}
                </div>

                <h3 className="text-h3 mb-4 leading-tight">{step.title}</h3>
                <p className="text-body text-foreground/65 leading-relaxed mb-6">
                  {step.body}
                </p>

                {/* Sample quote */}
                <div className="border-l-2 border-accent/40 pl-4 py-1">
                  <div className="label-mono text-accent/70 mb-1.5">{step.sampleLabel}</div>
                  <p className="font-serif italic text-sm text-foreground/80 leading-relaxed">
                    "{step.sample}"
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
