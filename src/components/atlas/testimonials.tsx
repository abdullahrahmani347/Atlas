"use client";

import { Reveal } from "./reveal";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  outcome: string;
  accent: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Priya Sharma",
    role: "Staff Product Designer",
    company: "Ramp",
    quote:
      "I'd been 'updating my portfolio' for 14 months. Atlas had it live in 8 minutes. The AI drafted copy that was sharper than what I would have written — and I write for a living.",
    outcome: "Hired at Ramp within 3 weeks",
    accent: "#FF5C39",
    initials: "PS",
  },
  {
    name: "Diego Morales",
    role: "Senior Frontend Engineer",
    company: "Vercel",
    quote:
      "The inline AI rewrite is the killer feature. I described my work, got a draft, then hit 'More confident' on three lines. The portfolio I shipped was better than anything I'd built in a week of tweaking.",
    outcome: "3 recruiter DMs in first week",
    accent: "#4A68FA",
    initials: "DM",
  },
  {
    name: "Hannah Weiss",
    role: "Brand Strategist",
    company: "Independent",
    quote:
      "I'm a freelancer. Every hour on my portfolio is an hour I'm not billing. Atlas let me ship a real portfolio in one coffee break, and the export meant I could host it on my own domain without anyone knowing I didn't code it.",
    outcome: "2 new clients in first month",
    accent: "#2DD4BF",
    initials: "HW",
  },
];

function TestimonialCard({ t, index }: { t: Testimonial; index: number }) {
  return (
    <Reveal delay={index * 0.1} className={index === 1 ? "lg:mt-12" : ""}>
      <div className="h-full p-6 rounded-2xl border border-border" style={{ background: "#0D0B14" }}>
        {/* Quote mark */}
        <div
          className="font-serif text-5xl leading-none mb-4"
          style={{ color: t.accent, opacity: 0.3 }}
        >
          "
        </div>

        {/* Quote */}
        <p className="text-body text-foreground/85 leading-relaxed mb-6">
          {t.quote}
        </p>

        {/* Outcome badge */}
        <div className="mb-6">
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs"
            style={{ background: `${t.accent}1a`, color: t.accent }}
          >
            <span className="w-1 h-1 rounded-full" style={{ background: t.accent }} />
            {t.outcome}
          </div>
        </div>

        {/* Author */}
        <div className="flex items-center gap-3 pt-4 border-t border-border">
          {/* Avatar — generated initials with accent */}
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-serif text-sm flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${t.accent}33, ${t.accent}11)`,
              color: t.accent,
              border: `1px solid ${t.accent}44`,
            }}
          >
            {t.initials}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-medium text-foreground truncate">{t.name}</div>
            <div className="label-mono text-foreground/40 truncate">
              {t.role} · {t.company}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-[var(--space-section)] border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-6 mb-12 sm:mb-16">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="label-mono text-accent">09 / Testimonials</span>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <h2 className="text-h2 max-w-2xl">
                People who shipped.{" "}
                <span className="em-serif text-foreground/50">And got results.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
