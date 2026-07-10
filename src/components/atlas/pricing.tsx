"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Reveal } from "./reveal";

type Billing = "monthly" | "yearly";

interface Tier {
  name: string;
  price: { monthly: number; yearly: number };
  tagline: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

const TIERS: Tier[] = [
  {
    name: "Free",
    price: { monthly: 0, yearly: 0 },
    tagline: "For getting started.",
    features: [
      "1 portfolio",
      "yourname.atlas.so subdomain",
      "AI-generated copy",
      "4 templates",
      "HTML export",
    ],
    cta: "Start free",
  },
  {
    name: "Pro",
    price: { monthly: 12, yearly: 9 },
    tagline: "For people who want to get hired.",
    features: [
      "Unlimited portfolios",
      "Custom domain (yourname.design)",
      "All templates + themes",
      "AI rewrite controls",
      "Live analytics",
      "Priority AI model",
      "Remove Atlas branding",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Studio",
    price: { monthly: 39, yearly: 32 },
    tagline: "For teams and agencies.",
    features: [
      "Everything in Pro",
      "Up to 10 team members",
      "Shared template library",
      "Custom branding",
      "SSO & permissions",
      "Dedicated support",
      "API access",
    ],
    cta: "Contact sales",
  },
];

export default function Pricing() {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <section id="pricing" className="relative py-[var(--space-section)] border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-6 mb-10">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="label-mono text-accent">06 / Pricing</span>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <h2 className="text-h2 max-w-2xl">
                Free to start.{" "}
                <span className="em-serif text-foreground/50">Cheap to stay.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        {/* Billing toggle */}
        <Reveal delay={0.15}>
          <div className="flex items-center justify-center gap-3 mb-12">
            <button
              onClick={() => setBilling("monthly")}
              className={`label-mono transition-colors ${billing === "monthly" ? "text-foreground" : "text-foreground/40"}`}
            >
              Monthly
            </button>
            <div
              className="relative w-12 h-6 rounded-full border border-border cursor-pointer"
              onClick={() => setBilling(billing === "monthly" ? "yearly" : "monthly")}
            >
              <div
                className="absolute top-0.5 w-5 h-5 rounded-full bg-accent transition-transform duration-300"
                style={{ transform: billing === "yearly" ? "translateX(24px)" : "translateX(2px)" }}
              />
            </div>
            <button
              onClick={() => setBilling("yearly")}
              className={`label-mono transition-colors flex items-center gap-2 ${billing === "yearly" ? "text-foreground" : "text-foreground/40"}`}
            >
              Yearly
              <span className="text-accent text-[10px]">−25%</span>
            </button>
          </div>
        </Reveal>

        {/* Tier cards */}
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08}>
              <div
                className={`relative h-full p-7 rounded-2xl border transition-colors ${
                  tier.featured
                    ? "border-accent/40 bg-accent/[0.04]"
                    : "border-border hover:border-foreground/20"
                }`}
                style={tier.featured ? { boxShadow: "0 0 30px rgba(255,92,57,0.1)" } : {}}
              >
                {tier.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-accent text-background label-mono">
                    Most popular
                  </div>
                )}

                {/* Name */}
                <h3 className="font-serif text-2xl mb-1">{tier.name}</h3>
                <p className="text-sm text-foreground/50 mb-5">{tier.tagline}</p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="font-serif text-4xl">
                      ${billing === "monthly" ? tier.price.monthly : tier.price.yearly}
                    </span>
                    <span className="label-mono text-foreground/40">/mo</span>
                  </div>
                  {billing === "yearly" && tier.price.yearly > 0 && (
                    <div className="label-mono text-foreground/30 mt-1">
                      billed annually
                    </div>
                  )}
                  {tier.price.monthly === 0 && (
                    <div className="label-mono text-foreground/30 mt-1">
                      forever
                    </div>
                  )}
                </div>

                {/* CTA */}
                <a
                  href="/builder"
                  data-cursor="start"
                  className={`block w-full text-center py-2.5 rounded-full text-sm font-medium transition-colors mb-6 ${
                    tier.featured
                      ? "bg-accent text-background hover:opacity-90"
                      : "border border-border text-foreground hover:bg-foreground/5"
                  }`}
                >
                  {tier.cta}
                </a>

                {/* Features */}
                <ul className="space-y-2.5">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-foreground/70">
                      <Check className="w-3.5 h-3.5 text-accent flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
