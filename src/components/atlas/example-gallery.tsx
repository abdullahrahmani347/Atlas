"use client";

import { useState } from "react";
import { Reveal } from "./reveal";
import { X } from "lucide-react";

interface Example {
  name: string;
  role: string;
  headline: string;
  template: string;
  accent: string;
  domain: string;
  metric: string;
}

const EXAMPLES: Example[] = [
  {
    name: "Sarah Chen",
    role: "Senior Product Designer",
    headline: "Designing checkout flows that convert",
    template: "Editorial",
    accent: "#FF5C39",
    domain: "Fintech",
    metric: "+23% conversion",
  },
  {
    name: "Marcus Okafor",
    role: "Full-Stack Engineer",
    headline: "Systems that scale to millions",
    template: "Brutalist",
    accent: "#4A68FA",
    domain: "Engineering",
    metric: "200K users",
  },
  {
    name: "Elena Vasquez",
    role: "Brand Designer",
    headline: "Identities that refuse to be ignored",
    template: "Editorial",
    accent: "#2DD4BF",
    domain: "Design",
    metric: "3 brand launches",
  },
  {
    name: "James Park",
    role: "Content Strategist",
    headline: "Words that move people to act",
    template: "Minimal",
    accent: "#F2EFE6",
    domain: "Media",
    metric: "500K readers",
  },
  {
    name: "Amara Diallo",
    role: "Product Manager",
    headline: "Shipping products people keep",
    template: "Grid",
    accent: "#E5484D",
    domain: "Commerce",
    metric: "$4M ARR",
  },
  {
    name: "Tom Hartley",
    role: "Motion Designer",
    headline: "Movement that means something",
    template: "Editorial",
    accent: "#FFB800",
    domain: "Media",
    metric: "12M views",
  },
];

function ExampleCard({ example, onClick }: { example: Example; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor="view"
      className="group relative text-left rounded-2xl overflow-hidden border border-border transition-colors hover:border-foreground/20"
      style={{ background: "#0D0B14" }}
    >
      {/* Thumbnail area */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* Domain-tinted background */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${example.accent}22 0%, transparent 60%), #08070C`,
          }}
        />
        {/* Mini portfolio preview */}
        <div className="absolute inset-0 p-5 flex flex-col justify-between">
          {/* Top bar */}
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: example.accent, opacity: 0.3 + i * 0.2 }}
                />
              ))}
            </div>
            <span
              className="label-mono"
              style={{ color: example.accent, fontSize: "7px", opacity: 0.6 }}
            >
              {example.domain}
            </span>
          </div>

          {/* Headline */}
          <div>
            <div
              className="font-serif text-sm leading-tight mb-2"
              style={{ color: "#F2EFE6" }}
            >
              {example.headline}
            </div>
            {/* Content lines */}
            <div className="space-y-1">
              <div
                className="h-0.5 rounded-full"
                style={{ background: "#F2EFE6", width: "70%", opacity: 0.15 }}
              />
              <div
                className="h-0.5 rounded-full"
                style={{ background: "#F2EFE6", width: "50%", opacity: 0.1 }}
              />
            </div>
          </div>

          {/* Bottom row */}
          <div className="flex items-center justify-between">
            <div
              className="px-2 py-0.5 rounded text-[8px] font-mono"
              style={{ background: `${example.accent}22`, color: example.accent }}
            >
              {example.metric}
            </div>
            <span className="label-mono" style={{ color: "#8A8794", fontSize: "7px" }}>
              {example.template}
            </span>
          </div>
        </div>

        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
          style={{ opacity: hovered ? 1 : 0, background: "rgba(8, 7, 12, 0.7)" }}
        >
          <span className="label-mono text-accent">view portfolio →</span>
        </div>
      </div>

      {/* Name + role */}
      <div className="p-4 flex items-center justify-between">
        <div>
          <div className="text-sm font-medium text-foreground">{example.name}</div>
          <div className="label-mono text-foreground/40 mt-0.5">{example.role}</div>
        </div>
      </div>
    </button>
  );
}

function ExpandedModal({ example, onClose }: { example: Example; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-strong rounded-3xl w-full max-w-2xl p-8 relative"
        onClick={(e) => e.stopPropagation()}
        style={{ background: "#0D0B14" }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-foreground/10 flex items-center justify-center text-foreground/50 hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Domain badge */}
        <div className="flex items-center gap-2 mb-6">
          <div
            className="px-2 py-1 rounded text-[10px] font-mono"
            style={{ background: `${example.accent}22`, color: example.accent }}
          >
            {example.domain}
          </div>
          <span className="label-mono text-foreground/40">{example.template} template</span>
        </div>

        {/* Headline */}
        <h3 className="font-serif text-3xl mb-3 leading-tight" style={{ color: "#F2EFE6" }}>
          {example.headline}
        </h3>

        {/* Name + role */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-serif text-lg"
            style={{ background: `${example.accent}33`, color: example.accent }}
          >
            {example.name.charAt(0)}
          </div>
          <div>
            <div className="text-sm font-medium text-foreground">{example.name}</div>
            <div className="label-mono text-foreground/40">{example.role}</div>
          </div>
        </div>

        {/* About */}
        <div className="mb-5">
          <div className="label-mono text-foreground/40 mb-2">About</div>
          <p className="text-sm text-foreground/70 leading-relaxed">
            I'm a {example.role.toLowerCase()} who turns complex problems into
            clear, measurable outcomes. My work spans {example.domain.toLowerCase()}{" "}
            and beyond, with a focus on shipping things that matter.
          </p>
        </div>

        {/* Metric */}
        <div className="mb-5">
          <div className="label-mono text-foreground/40 mb-2">Outcome</div>
          <div className="font-serif text-2xl" style={{ color: example.accent }}>
            {example.metric}
          </div>
        </div>

        {/* Skills */}
        <div className="mb-5">
          <div className="label-mono text-foreground/40 mb-2">Skills</div>
          <div className="flex flex-wrap gap-1.5">
            {["Strategy", "Research", "Prototyping", "Leadership", "Analytics"].map((s) => (
              <span
                key={s}
                className="px-2 py-0.5 text-[11px] font-mono rounded"
                style={{
                  background: `${example.accent}1a`,
                  color: "#F2EFE6",
                  border: `1px solid ${example.accent}33`,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full"
          style={{ background: example.accent, color: "#08070C" }}
        >
          Get in touch →
        </div>
      </div>
    </div>
  );
}

export default function ExampleGallery() {
  const [selected, setSelected] = useState<Example | null>(null);

  return (
    <section id="gallery" className="relative py-[var(--space-section)] border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-6 mb-12 sm:mb-16">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="label-mono text-accent">05 / Showcase</span>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <h2 className="text-h2 max-w-2xl">
                Portfolios built with Atlas.{" "}
                <span className="em-serif text-foreground/50">Real people, real outcomes.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXAMPLES.map((ex, i) => (
            <Reveal key={ex.name} delay={i * 0.06}>
              <ExampleCard example={ex} onClick={() => setSelected(ex)} />
            </Reveal>
          ))}
        </div>
      </div>

      {selected && <ExpandedModal example={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
