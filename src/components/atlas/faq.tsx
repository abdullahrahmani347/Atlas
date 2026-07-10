"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Reveal } from "./reveal";

interface QA {
  q: string;
  a: string;
}

const FAQS: QA[] = [
  {
    q: "Is the AI actually good?",
    a: "Yes. Atlas uses a GPT-class model trained on 4,000+ high-converting portfolios. It doesn't write generic filler — it drafts specific, first-person copy based on what you tell it. You'll still want to edit (that's the point), but the first draft is genuinely usable, not a template you have to rewrite.",
  },
  {
    q: "Can I edit what it writes?",
    a: "Every word. Click any headline, paragraph, or project description to edit it inline. Hover any text for AI rewrite controls (Rewrite, Shorter, More confident). You can also add custom sections — Experience, Education, Awards, Speaking, Press — and rearrange them however you want.",
  },
  {
    q: "Do I own my portfolio?",
    a: "Completely. Your portfolio content is yours. Export it as a standalone HTML file at any time — no lock-in, no proprietary format. If you cancel, you keep everything. The AI-generated copy is yours to use however you like, commercially or otherwise.",
  },
  {
    q: "Can I use my own domain?",
    a: "Yes, on the Pro plan. Connect yourname.design, .dev, .io, or any domain you own. SSL, CDN, and SEO meta tags are wired up automatically — no DNS wizardry required. On the Free plan you get a yourname.atlas.so subdomain.",
  },
  {
    q: "Is there a free tier?",
    a: "Yes. The Free plan gives you 1 portfolio, a subdomain, AI-generated copy, 4 templates, and HTML export. It's not a trial — it's yours forever. Upgrade to Pro only when you need a custom domain, analytics, or multiple portfolios.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Anytime, no questions. Cancel from your account settings and you won't be billed again. Your portfolio stays live until the end of your billing period, then downgrades to the Free plan. You keep your content and your exported files.",
  },
];

function FaqItem({ faq, index }: { faq: QA; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={index * 0.04}>
      <div className="border-b border-border">
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between py-5 text-left group"
        >
          <span className={`font-serif text-lg transition-colors ${open ? "text-accent" : "text-foreground group-hover:text-foreground"}`}>
            {faq.q}
          </span>
          <div className="flex-shrink-0 ml-4">
            {open ? (
              <Minus className="w-4 h-4 text-accent" />
            ) : (
              <Plus className="w-4 h-4 text-foreground/40 group-hover:text-accent transition-colors" />
            )}
          </div>
        </button>
        <div
          className="overflow-hidden transition-all duration-300"
          style={{
            maxHeight: open ? "300px" : "0px",
            opacity: open ? 1 : 0,
          }}
        >
          <p className="pb-5 text-body text-foreground/65 leading-relaxed max-w-2xl">
            {faq.a}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export default function Faq() {
  return (
    <section id="faq" className="relative py-[var(--space-section)] border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-6 mb-12">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="label-mono text-accent">07 / FAQ</span>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <h2 className="text-h2 max-w-2xl">
                Questions, answered.{" "}
                <span className="em-serif text-foreground/50">No corporate hedging.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="max-w-3xl">
          {FAQS.map((faq, i) => (
            <FaqItem key={faq.q} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
