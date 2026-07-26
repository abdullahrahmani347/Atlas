"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PublishedPortfolio {
  id: string;
  title: string;
  heroHeadline: string;
  heroSubhead: string;
  about: string;
  aboutLong: string;
  philosophy: string;
  process: string;
  projects: any[];
  skills: string[];
  cta: string;
  email: string;
  location: string;
  availability: string;
  sections: any[];
  template: string;
  theme: string;
  dark: boolean;
  radius: number;
  fontSize: number;
  heroStyle: string;
}

export default function PublishedPortfolioPage({ params }: { params: Promise<{ slug: string }> }) {
  const [portfolio, setPortfolio] = useState<PublishedPortfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [slug, setSlug] = useState("");

  useEffect(() => {
    params.then(p => setSlug(p.slug));
  }, [params]);

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/atlas/publish?slug=${slug}`)
      .then(res => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then(data => {
        if (data.portfolio) setPortfolio(data.portfolio);
        else setError(true);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[100svh] flex items-center justify-center bg-background">
        <div className="w-10 h-10 rounded-full border-2 border-foreground/20 border-t-accent animate-spin" />
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="min-h-[100svh] flex flex-col items-center justify-center bg-background text-foreground gap-4">
        <h1 className="font-serif text-4xl">404</h1>
        <p className="text-foreground/60">This portfolio doesn&apos;t exist or has been removed.</p>
        <Link href="/" className="text-accent hover:underline">← Back to Atlas</Link>
      </div>
    );
  }

  const p = portfolio;
  const bg = p.dark ? "#08070C" : "#F5F2EC";
  const fg = p.dark ? "#F2EFE6" : "#08070C";
  const muted = p.dark ? "#8A8794" : "#525258";
  const border = p.dark ? "rgba(242,239,230,0.08)" : "rgba(8,7,12,0.10)";
  const cardBg = p.dark ? "rgba(242,239,230,0.015)" : "rgba(8,7,12,0.015)";
  const accent = p.theme === "vermillion" ? "#FF5C39" : p.theme === "indigo" ? "#4A68FA" : p.theme === "teal" ? "#2DD4BF" : p.theme === "rose" ? "#E5484D" : "#F2EFE6";
  const accentText = accent === "#F2EFE6" ? "#08070C" : "#F2EFE6";
  const r = p.radius;
  const serif = "'Instrument Serif', Georgia, serif";
  const sans = "Inter, system-ui, sans-serif";
  const mono = "'JetBrains Mono', monospace";
  const titleFont = p.template === "brutalist" ? mono : serif;
  const bodyFont = p.template === "brutalist" ? mono : sans;

  return (
    <div style={{ background: bg, color: fg, minHeight: "100vh", fontFamily: bodyFont }}>
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "40px 24px" }}>
        {/* Nav */}
        <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "16px", borderBottom: `${border} 1px solid`, marginBottom: "40px" }}>
          <span style={{ fontFamily: serif, fontSize: "1.125rem" }}>
            {(p.heroHeadline || "Portfolio").split(" ")[0]}<span style={{ color: accent }}>.</span>
          </span>
          <Link href="/" style={{ fontFamily: mono, fontSize: "0.625rem", color: muted, textDecoration: "none" }}>
            Built with Atlas →
          </Link>
        </nav>

        {/* Hero */}
        <h1 style={{ fontFamily: titleFont, fontSize: "clamp(2rem,6vw,3.5rem)", lineHeight: 1.02, letterSpacing: "-0.025em", fontWeight: 400, marginBottom: "12px" }}>
          {p.heroHeadline}
        </h1>
        {p.heroSubhead && <p style={{ fontSize: "1.125rem", color: muted, maxWidth: "560px", marginBottom: "40px" }}>{p.heroSubhead}</p>}

        {/* About */}
        {p.about && (
          <section style={{ marginTop: "40px" }}>
            <div style={{ fontFamily: mono, fontSize: "0.6875rem", textTransform: "uppercase", letterSpacing: "0.18em", color: accent, marginBottom: "8px" }}>About</div>
            <p style={{ fontSize: "0.9375rem", color: muted, lineHeight: 1.7 }}>{p.about}</p>
          </section>
        )}

        {/* Projects */}
        {p.projects.length > 0 && (
          <section style={{ marginTop: "40px" }}>
            <div style={{ fontFamily: mono, fontSize: "0.6875rem", textTransform: "uppercase", letterSpacing: "0.18em", color: accent, marginBottom: "12px" }}>Selected Work</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {p.projects.map((proj, i) => (
                <div key={i} style={{ padding: "20px", borderRadius: `${r}px`, background: cardBg, border: `${border} 1px solid` }}>
                  {proj.thumbnail && <img src={proj.thumbnail} alt={proj.name} style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: `${r}px`, marginBottom: "12px" }} />}
                  <h3 style={{ fontFamily: titleFont, fontSize: "1.5rem", marginBottom: "4px", letterSpacing: "-0.02em" }}>{proj.name}</h3>
                  <div style={{ fontFamily: mono, fontSize: "0.75rem", color: accent, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "8px" }}>{proj.role}</div>
                  {proj.outcome && <p style={{ fontSize: "0.9375rem", color: muted, lineHeight: 1.6 }}>{proj.outcome}</p>}
                  {proj.caseStudy && (
                    <div style={{ marginTop: "16px" }}>
                      {proj.caseStudy.problem && <p style={{ fontSize: "0.875rem", color: muted, lineHeight: 1.6, marginBottom: "8px" }}><strong style={{ color: accent }}>Problem:</strong> {proj.caseStudy.problem}</p>}
                      {proj.caseStudy.approach && <p style={{ fontSize: "0.875rem", color: muted, lineHeight: 1.6, marginBottom: "8px" }}><strong style={{ color: accent }}>Approach:</strong> {proj.caseStudy.approach}</p>}
                      {proj.caseStudy.metrics && <p style={{ fontSize: "0.875rem", color: muted, lineHeight: 1.6, marginBottom: "8px" }}><strong style={{ color: accent }}>Results:</strong> {proj.caseStudy.metrics}</p>}
                      {proj.caseStudy.reflection && <p style={{ fontSize: "0.875rem", color: muted, lineHeight: 1.6 }}><strong style={{ color: accent }}>Reflection:</strong> {proj.caseStudy.reflection}</p>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {p.skills.length > 0 && (
          <section style={{ marginTop: "40px" }}>
            <div style={{ fontFamily: mono, fontSize: "0.6875rem", textTransform: "uppercase", letterSpacing: "0.18em", color: accent, marginBottom: "8px" }}>Skills</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {p.skills.map((s, i) => (
                <span key={i} style={{ padding: "4px 10px", fontFamily: mono, fontSize: "0.75rem", borderRadius: `${Math.max(r - 4, 0)}px`, background: `${accent}1a`, color: fg, border: `${accent}33 1px solid` }}>{s}</span>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        {(p.email || p.location || p.availability) && (
          <section style={{ marginTop: "40px" }}>
            <div style={{ fontFamily: mono, fontSize: "0.6875rem", textTransform: "uppercase", letterSpacing: "0.18em", color: accent, marginBottom: "12px" }}>Contact</div>
            {p.availability && <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: accent }} /><span style={{ fontSize: "0.875rem" }}>{p.availability}</span></div>}
            {p.email && <div style={{ marginBottom: "8px" }}><a href={`mailto:${p.email}`} style={{ color: accent, textDecoration: "none", fontSize: "0.875rem" }}>{p.email}</a></div>}
            {p.location && <div style={{ fontSize: "0.875rem", color: muted }}>{p.location}</div>}
          </section>
        )}

        {/* CTA */}
        {p.cta && (
          <a href={`mailto:${p.email || ""}`} style={{ display: "inline-block", marginTop: "32px", padding: "12px 24px", background: accent, color: accentText, borderRadius: `${r}px`, textDecoration: "none", fontWeight: 500, fontSize: "0.9375rem" }}>
            {p.cta}
          </a>
        )}

        <footer style={{ marginTop: "80px", paddingTop: "24px", borderTop: `${border} 1px solid`, fontFamily: mono, fontSize: "0.6875rem", color: muted, textTransform: "uppercase", letterSpacing: "0.15em" }}>
          Built with <Link href="/" style={{ color: accent, textDecoration: "none" }}>Atlas</Link>
        </footer>
      </div>
    </div>
  );
}
