"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";
import { THEMES, type PortfolioProject, type CustomSection } from "@/lib/atlas/types";
import { useToast } from "@/hooks/use-toast";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function generateHtml(): string {
  const s = usePortfolioStore.getState();
  const theme = THEMES[s.theme];
  const bg = s.dark ? "#08070C" : "#F5F2EC";
  const fg = s.dark ? "#F2EFE6" : "#08070C";
  const muted = s.dark ? "#8A8794" : "#525258";
  const border = s.dark ? "rgba(242,239,230,0.08)" : "rgba(8,7,12,0.10)";
  const serif = `'Instrument Serif', Georgia, serif`;
  const sans = `Inter, system-ui, sans-serif`;
  const mono = `'JetBrains Mono', monospace`;
  const r = s.radius;

  const projectHtml = (p: PortfolioProject, i: number) => {
    const thumb = p.thumbnail
      ? `<img src="${p.thumbnail}" alt="${escapeHtml(p.name)}" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:${r}px;margin-bottom:12px;" />`
      : "";
    return `<div style="border:${s.dark ? "rgba(242,239,230,0.06)" : "rgba(8,7,12,0.06)"} 1px solid;padding:20px;border-radius:${r}px;">
      ${thumb}
      <h3 style="font-family:${serif};font-size:1.5rem;margin:0 0 4px 0;letter-spacing:-0.02em;">${escapeHtml(p.name)}</h3>
      <div style="font-family:${mono};font-size:0.75rem;color:${theme.primary};text-transform:uppercase;letter-spacing:0.15em;margin-bottom:8px;">${escapeHtml(p.role)}</div>
      ${p.outcome ? `<p style="font-family:${sans};font-size:0.9375rem;color:${muted};line-height:1.6;margin:0;">${escapeHtml(p.outcome)}</p>` : ""}
    </div>`;
  };

  const skillsHtml = s.skills
    .map(
      (sk) =>
        `<span style="display:inline-block;padding:4px 10px;font-family:${mono};font-size:0.75rem;border-radius:${Math.max(
          r - 4,
          0
        )}px;background:${theme.primary}1a;color:${fg};border:${theme.primary}33 1px solid;">${escapeHtml(
          sk
        )}</span>`
    )
    .join(" ");

  // Template-specific layouts
  let projectsSection = "";
  if (s.template === "grid") {
    projectsSection = `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;">${s.projects
      .map(projectHtml)
      .join("")}</div>`;
  } else if (s.template === "minimal") {
    projectsSection = s.projects
      .map(
        (p, i) =>
          `<div style="padding:24px 0;border-bottom:${border} 1px solid;">
        <h3 style="font-family:${serif};font-size:1.25rem;margin:0 0 6px 0;">${escapeHtml(p.name)}</h3>
        <div style="font-family:${sans};font-size:0.875rem;color:${muted};">${escapeHtml(p.role)}${p.outcome ? ` · ${escapeHtml(p.outcome)}` : ""}</div>
      </div>`
      )
      .join("");
  } else if (s.template === "brutalist") {
    projectsSection = s.projects
      .map(
        (p, i) =>
          `<div style="border:${fg} 2px solid;padding:20px;margin-bottom:12px;">
        <h3 style="font-family:${mono};font-size:1.125rem;margin:0 0 4px 0;text-transform:uppercase;">${escapeHtml(
          p.name
        )}</h3>
        <div style="font-family:${mono};font-size:0.75rem;color:${theme.primary};text-transform:uppercase;">${escapeHtml(
          p.role
        )}</div>
        ${p.outcome ? `<p style="font-family:${mono};font-size:0.875rem;color:${muted};margin:8px 0 0 0;">${escapeHtml(p.outcome)}</p>` : ""}
      </div>`
      )
      .join("");
  } else {
    // editorial (default)
    projectsSection = `<div style="display:flex;flex-direction:column;gap:16px;">${s.projects
      .map(projectHtml)
      .join("")}</div>`;
  }

  // Brutalist uses mono for everything
  const titleFont = s.template === "brutalist" ? mono : serif;
  const bodyFont = s.template === "brutalist" ? mono : sans;
  const titleSize = s.template === "minimal" ? "2.5rem" : s.template === "brutalist" ? "2rem" : "3.5rem";
  const containerMax = s.template === "minimal" ? "560px" : "760px";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(s.heroHeadline || s.title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { background:${bg}; color:${fg}; font-family:${bodyFont}; line-height:1.6; padding:80px 24px; }
  .container { max-width:${containerMax}; margin:0 auto; }
  h1 { font-family:${titleFont}; font-size:${titleSize}; line-height:1.02; letter-spacing:-0.025em; font-weight:${s.template === "brutalist" ? "500" : "400"}; ${s.template === "brutalist" ? "text-transform:uppercase;" : ""} }
  .subhead { font-family:${bodyFont}; font-size:1.125rem; color:${muted}; margin-top:12px; max-width:560px; }
  .section-label { font-family:${mono}; font-size:0.6875rem; text-transform:uppercase; letter-spacing:0.18em; color:${theme.primary}; margin-bottom:8px; }
  .about { font-family:${bodyFont}; font-size:0.9375rem; color:${muted}; line-height:1.7; margin:8px 0 0 0; }
  .skills { display:flex; flex-wrap:wrap; gap:8px; }
  .cta { display:inline-block; margin-top:32px; padding:12px 24px; background:${theme.primary}; color:${theme.primary === "#F2EFE6" ? "#08070C" : "#F2EFE6"}; border-radius:${r}px; font-family:${bodyFont}; font-size:0.9375rem; font-weight:500; text-decoration:none; }
  section { margin-top:48px; }
  footer { margin-top:80px; padding-top:24px; border-top:${border} 1px solid; font-family:${mono}; font-size:0.6875rem; color:${muted}; text-transform:uppercase; letter-spacing:0.15em; }
</style>
</head>
<body>
<div class="container">
  <h1>${escapeHtml(s.heroHeadline || "Your headline here")}</h1>
  ${s.heroSubhead ? `<p class="subhead">${escapeHtml(s.heroSubhead)}</p>` : ""}

  ${s.about ? `<section><div class="section-label">About</div><p class="about">${escapeHtml(s.about)}</p></section>` : ""}

  ${s.projects.length ? `<section><div class="section-label">Selected work</div>${projectsSection}</section>` : ""}

  ${s.skills.length ? `<section><div class="section-label">Skills</div><div class="skills">${skillsHtml}</div></section>` : ""}

  ${s.sections.map((sec: CustomSection) => {
    const itemsHtml = sec.items.map((item) => `
      <div style="padding:12px 0;border-bottom:${border} 1px solid;">
        <div style="font-family:${titleFont};font-size:1.0625rem;margin:0 0 2px 0;">${escapeHtml(item.title)}</div>
        <div style="font-family:${mono};font-size:0.75rem;color:${theme.primary};text-transform:uppercase;letter-spacing:0.12em;">${escapeHtml(item.org)}${item.period ? ` · ${escapeHtml(item.period)}` : ""}</div>
        ${item.description ? `<p style="font-family:${bodyFont};font-size:0.875rem;color:${muted};line-height:1.6;margin:6px 0 0 0;">${escapeHtml(item.description)}</p>` : ""}
      </div>
    `).join("");
    return `<section><div class="section-label">${escapeHtml(sec.title)}</div>${itemsHtml}</section>`;
  }).join("")}

  ${s.cta ? `<a href="#" class="cta">${escapeHtml(s.cta)}</a>` : ""}

  <footer>Built with Atlas</footer>
</div>
</body>
</html>`;
}

export default function ExportButton() {
  const [exporting, setExporting] = useState(false);
  const { toast } = useToast();

  const handleExport = () => {
    setExporting(true);
    try {
      const html = generateHtml();
      const s = usePortfolioStore.getState();
      const slug = (s.heroHeadline || s.title || "portfolio")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 40);
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${slug || "portfolio"}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({
        title: "Portfolio exported",
        description: "Standalone HTML file downloaded.",
      });
    } catch (err) {
      toast({
        title: "Export failed",
        description: "Something went wrong.",
        variant: "destructive",
      });
    } finally {
      setExporting(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={exporting}
      data-cursor="export"
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-xs hover:border-accent/40 hover:bg-accent/[0.06] text-foreground/70 hover:text-foreground transition-colors disabled:opacity-40"
    >
      {exporting ? (
        <Loader2 className="w-3 h-3 animate-spin" />
      ) : (
        <Download className="w-3 h-3" />
      )}
      Export HTML
    </button>
  );
}
