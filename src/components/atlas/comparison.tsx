"use client";

import { Check, X, Minus } from "lucide-react";
import { Reveal } from "./reveal";

type CellValue = "yes" | "no" | "partial";

interface Feature {
  feature: string;
  atlas: CellValue;
  framer: CellValue;
  readcv: CellValue;
  squarespace: CellValue;
}

const FEATURES: Feature[] = [
  {
    feature: "AI-generated copy",
    atlas: "yes",
    framer: "no",
    readcv: "no",
    squarespace: "no",
  },
  {
    feature: "AI rewrite controls",
    atlas: "yes",
    framer: "no",
    readcv: "no",
    squarespace: "no",
  },
  {
    feature: "Inline editing",
    atlas: "yes",
    framer: "yes",
    readcv: "partial",
    squarespace: "yes",
  },
  {
    feature: "Custom domains",
    atlas: "yes",
    framer: "yes",
    readcv: "yes",
    squarespace: "yes",
  },
  {
    feature: "Free tier",
    atlas: "yes",
    framer: "partial",
    readcv: "yes",
    squarespace: "no",
  },
  {
    feature: "1-second deploys",
    atlas: "yes",
    framer: "no",
    readcv: "yes",
    squarespace: "no",
  },
  {
    feature: "Live analytics",
    atlas: "yes",
    framer: "yes",
    readcv: "yes",
    squarespace: "yes",
  },
  {
    feature: "Time to publish",
    atlas: "partial",
    framer: "partial",
    readcv: "partial",
    squarespace: "partial",
  },
];

const TIME_DATA: Record<string, string> = {
  atlas: "~5 min",
  framer: "~2 hours",
  readcv: "~30 min",
  squarespace: "~4 hours",
};

const COLUMNS = [
  { key: "atlas", name: "Atlas", featured: true },
  { key: "framer", name: "Framer", featured: false },
  { key: "readcv", name: "Read.cv", featured: false },
  { key: "squarespace", name: "Squarespace", featured: false },
];

function Cell({ value, time }: { value: CellValue; time?: string }) {
  if (time) {
    return <span className="label-mono text-foreground/60">{time}</span>;
  }
  if (value === "yes") return <Check className="w-4 h-4 text-accent" />;
  if (value === "partial") return <Minus className="w-4 h-4 text-foreground/40" />;
  return <X className="w-4 h-4 text-foreground/20" />;
}

export default function Comparison() {
  return (
    <section id="comparison" className="relative py-[var(--space-section)] border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-6 mb-12">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="label-mono text-accent">08 / Comparison</span>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <h2 className="text-h2 max-w-2xl">
                How we stack up.{" "}
                <span className="em-serif text-foreground/50">Honest where we're not ahead.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.15}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 pr-4 label-mono text-foreground/40 font-normal">
                    Feature
                  </th>
                  {COLUMNS.map((col) => (
                    <th
                      key={col.key}
                      className={`text-center py-4 px-2 ${col.featured ? "text-accent" : "text-foreground/60"}`}
                    >
                      <div className={`font-serif text-xl ${col.featured ? "text-accent" : ""}`}>
                        {col.name}
                      </div>
                      {col.featured && (
                        <div className="label-mono text-accent/60 mt-0.5">this is us</div>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEATURES.map((row, i) => (
                  <tr
                    key={row.feature}
                    className="border-b border-border/50"
                    style={{ background: i % 2 === 0 ? "rgba(242,239,230,0.015)" : "transparent" }}
                  >
                    <td className="py-4 pr-4 text-sm text-foreground/80">
                      {row.feature}
                    </td>
                    {COLUMNS.map((col) => (
                      <td
                        key={col.key}
                        className={`text-center py-4 px-2 ${col.featured ? "bg-accent/[0.03]" : ""}`}
                      >
                        <div className="flex justify-center">
                          <Cell
                            value={row[col.key as keyof typeof row] as CellValue}
                            time={row.feature === "Time to publish" ? TIME_DATA[col.key] : undefined}
                          />
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-8 max-w-2xl">
            <p className="text-sm text-foreground/50 leading-relaxed">
              We're not better at everything. Framer has deeper design controls.
              Read.cv has a stronger community. Squarespace has 20 years of e-commerce.
              What Atlas has is speed — from "I should update my portfolio" to "I just
              shipped it" in under 5 minutes. That's the only thing most people actually need.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
