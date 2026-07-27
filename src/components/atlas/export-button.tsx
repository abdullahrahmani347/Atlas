"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";
import { THEMES, type PortfolioProject, type CustomSection, type CaseStudy, type KeyDecision } from "@/lib/atlas/types";
import { useToast } from "@/hooks/use-toast";

function escapeHtml(s: string): string {
  return (s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function generateHtml(): string {
  const s = usePortfolioStore.getState();
  const theme = THEMES[s.theme];
  // Override with custom color
  const accent = s.customColor || theme.primary;
  const accentText = accent === "#F2EFE6" ? "#08070C" : "#F2EFE6";

  // Font pair
  const fontPairs: Record<string, { heading: string; body: string }> = {
    "serif-sans": { heading: "'Instrument Serif', Georgia, serif", body: "Inter, system-ui, sans-serif" },
    "sans-mono": { heading: "Inter, system-ui, sans-serif", body: "'JetBrains Mono', monospace" },
    "serif-mono": { heading: "'Instrument Serif', Georgia, serif", body: "'JetBrains Mono', monospace" },
    "all-sans": { heading: "Inter, system-ui, sans-serif", body: "Inter, system-ui, sans-serif" },
    "all-mono": { heading: "'JetBrains Mono', monospace", body: "'JetBrains Mono', monospace" },
  };
  const fp = fontPairs[s.fontPair] || fontPairs["serif-sans"];
  const bg = s.dark ? "#08070C" : "#F5F2EC";
  const fg = s.dark ? "#F2EFE6" : "#08070C";
  const muted = s.dark ? "#8A8794" : "#525258";
  const border = s.dark ? "rgba(242,239,230,0.08)" : "rgba(8,7,12,0.10)";
  const cardBg = s.dark ? "rgba(242,239,230,0.015)" : "rgba(8,7,12,0.015)";
  const serif = fp.heading;
  const sans = fp.body;
  const mono = `'JetBrains Mono', monospace`;
  const r = s.radius;
  const titleFont = s.template === "brutalist" ? mono : serif;
  const bodyFont = s.template === "brutalist" ? mono : sans;
  const titleSize = s.template === "minimal" ? "2.5rem" : s.template === "brutalist" ? "2rem" : "3.5rem";
  const containerMax = s.template === "minimal" ? "560px" : "760px";

  // Density affects spacing
  const densityMult = s.density === "compact" ? 0.7 : 1;
  const sectionGap = `${40 * densityMult}px`;
  const cardPad = `${20 * densityMult}px`;

  // ---------- Nav ----------
  const navHtml = `
  <nav id="atlas-nav" style="display:flex;align-items:center;justify-content:space-between;padding:16px 0;border-bottom:${border} 1px solid;margin-bottom:40px;">
    <a href="#home" onclick="atlasNav('home')" style="font-family:${serif};font-size:1.125rem;color:${fg};text-decoration:none;">
      ${escapeHtml((s.heroHeadline || "Portfolio").split(" ")[0])}<span style="color:${accent};">.</span>
    </a>
    <div style="display:flex;gap:4px;">
      <a href="#home" onclick="atlasNav('home')" class="nav-link" data-page="home" style="font-family:${mono};font-size:0.75rem;color:${muted};text-decoration:none;padding:4px 10px;border-radius:999px;cursor:pointer;">Home</a>
      <a href="#work" onclick="atlasNav('work')" class="nav-link" data-page="work" style="font-family:${mono};font-size:0.75rem;color:${muted};text-decoration:none;padding:4px 10px;border-radius:999px;cursor:pointer;">Work</a>
      <a href="#about" onclick="atlasNav('about')" class="nav-link" data-page="about" style="font-family:${mono};font-size:0.75rem;color:${muted};text-decoration:none;padding:4px 10px;border-radius:999px;cursor:pointer;">About</a>
      <a href="#contact" onclick="atlasNav('contact')" class="nav-link" data-page="contact" style="font-family:${mono};font-size:0.75rem;color:${muted};text-decoration:none;padding:4px 10px;border-radius:999px;cursor:pointer;">Contact</a>
    </div>
  </nav>`;

  // ---------- Home page ----------
  let heroHtml = "";
  if (s.heroStyle === "showcase" && s.projects[0]?.thumbnail) {
    heroHtml = `
    <img src="${s.projects[0].thumbnail}" alt="Featured" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:${r}px;margin-bottom:16px;" />
    <h1 style="font-family:${titleFont};font-size:${titleSize};line-height:1.02;letter-spacing:-0.025em;font-weight:${s.template === "brutalist" ? "500" : "400"};${s.template === "brutalist" ? "text-transform:uppercase;" : ""}">${escapeHtml(s.heroHeadline)}</h1>`;
  } else if (s.heroStyle === "split") {
    heroHtml = `
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:16px;align-items:center;">
      <div>
        <h1 style="font-family:${titleFont};font-size:${titleSize};line-height:1.02;letter-spacing:-0.025em;font-weight:${s.template === "brutalist" ? "500" : "400"};">${escapeHtml(s.heroHeadline)}</h1>
        ${s.heroSubhead ? `<p style="font-family:${bodyFont};font-size:1rem;color:${muted};margin-top:8px;">${escapeHtml(s.heroSubhead)}</p>` : ""}
      </div>
      <div style="display:flex;align-items:center;justify-content:center;">
        <div style="width:80px;height:80px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:${serif};font-size:1.5rem;background:linear-gradient(135deg,${accent}44,${accent}11);color:${accent};border:2px solid ${accent}44;">${escapeHtml((s.heroHeadline || "Y").charAt(0))}</div>
      </div>
    </div>`;
  } else if (s.heroStyle === "typewriter") {
    heroHtml = `
    <h1 id="typewriter-h1" style="font-family:${titleFont};font-size:${titleSize};line-height:1.02;letter-spacing:-0.025em;font-weight:${s.template === "brutalist" ? "500" : "400"};">${escapeHtml(s.heroHeadline)}<span id="tw-cursor" style="display:inline-block;width:3px;height:0.8em;background:${accent};margin-left:2px;vertical-align:text-bottom;animation:blink 1s step-end infinite;"></span></h1>`;
  } else {
    heroHtml = `
    <h1 style="font-family:${titleFont};font-size:${titleSize};line-height:1.02;letter-spacing:-0.025em;font-weight:${s.template === "brutalist" ? "500" : "400"};${s.template === "brutalist" ? "text-transform:uppercase;" : ""}">${escapeHtml(s.heroHeadline)}</h1>`;
  }

  const homeProjects = s.projects.slice(0, 2).map((p) => `
    <div style="display:flex;align-items:flex-start;gap:12px;padding:10px;border-radius:${Math.max(r - 2, 0)}px;background:${cardBg};border:${border} 1px solid;">
      <div style="width:2px;align-self:stretch;border-radius:999px;background:${accent};flex-shrink:0;"></div>
      <div style="flex:1;min-width:0;">
        <div style="font-family:${titleFont};font-size:1rem;color:${fg};">${escapeHtml(p.name)}</div>
        <div style="font-size:0.6875rem;color:${muted};">${escapeHtml(p.role)}${p.outcome ? ` · ${escapeHtml(p.outcome)}` : ""}</div>
      </div>
    </div>`).join("");

  const skillsHtml = s.skills.map((sk) =>
    `<span style="display:inline-block;padding:4px 10px;font-family:${mono};font-size:0.75rem;border-radius:${Math.max(r - 4, 0)}px;background:${accent}1a;color:${fg};border:${accent}33 1px solid;">${escapeHtml(sk)}</span>`
  ).join(" ");

  const homePage = `
  <div class="atlas-page" id="page-home">
    ${heroHtml}
    ${s.heroSubhead && s.heroStyle !== "split" ? `<p style="font-family:${bodyFont};font-size:1.125rem;color:${muted};margin-top:12px;max-width:560px;">${escapeHtml(s.heroSubhead)}</p>` : ""}

    ${s.about ? `<section><div class="section-label">About</div><p class="about">${escapeHtml(s.about)}</p></section>` : ""}

    ${s.projects.length ? `<section><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><div class="section-label" style="margin-bottom:0;">Selected Work</div><a onclick="atlasNav('work')" style="font-family:${mono};font-size:0.625rem;color:${muted};cursor:pointer;">View all →</a></div><div style="display:flex;flex-direction:column;gap:8px;">${homeProjects}</div></section>` : ""}

    ${s.skills.length ? `<section><div class="section-label">Skills</div><div class="skills">${skillsHtml}</div></section>` : ""}

    ${s.cta ? `<a href="#contact" onclick="atlasNav('contact')" class="cta">${escapeHtml(s.cta)}</a>` : ""}
  </div>`;

  // ---------- Work page (with search + filter) ----------
  const projectTags = Array.from(new Set(s.projects.flatMap(p => p.tags || []).filter(Boolean)));
  const workProjects = s.projects.map((p) => {
    const thumb = p.thumbnail ? `<img src="${p.thumbnail}" alt="${escapeHtml(p.name)}" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:${r}px;margin-bottom:8px;" />` : "";
    const tags = (p.tags || []).map((t: string) => `<span style="padding:2px 6px;font-family:${mono};font-size:0.5rem;border-radius:4px;background:${accent}15;color:${accent};">${escapeHtml(t)}</span>`).join(" ");
    return `
    <a onclick="atlasNav('case-study','${escapeHtml(p.slug)}')" class="work-card" data-name="${escapeHtml(p.name.toLowerCase())}" data-role="${escapeHtml(p.role.toLowerCase())}" data-tags="${escapeHtml((p.tags || []).join(","))}" style="display:block;padding:12px;border-radius:${r}px;background:${cardBg};border:${border} 1px solid;cursor:pointer;text-decoration:none;">
      ${thumb}
      <div style="font-family:${titleFont};font-size:1rem;color:${fg};">${escapeHtml(p.name)}</div>
      <div style="font-size:0.6875rem;color:${muted};">${escapeHtml(p.role)}</div>
      ${p.outcome ? `<div style="font-size:0.6875rem;color:${muted};margin-top:4px;">${escapeHtml(p.outcome)}</div>` : ""}
      ${tags ? `<div style="display:flex;gap:4px;margin-top:6px;">${tags}</div>` : ""}
      <div style="font-family:${mono};font-size:0.5625rem;color:${accent};margin-top:8px;">View case study →</div>
    </a>`;
  }).join("");

  const domainFilters = projectTags.length > 0
    ? `<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:12px;">
        <button onclick="filterWork('all')" id="filter-all" class="filter-btn active" style="padding:2px 8px;border-radius:999px;font-size:0.625rem;border:${accent}44 1px solid;background:${accent}22;color:${accent};cursor:pointer;">All</button>
        ${projectTags.map(t => `<button onclick="filterWork('${escapeHtml(t)}')" id="filter-${escapeHtml(t)}" class="filter-btn" style="padding:2px 8px;border-radius:999px;font-size:0.625rem;border:${border} 1px solid;color:${muted};cursor:pointer;">${escapeHtml(t)}</button>`).join("")}
      </div>`
    : "";

  const workPage = `
  <div class="atlas-page" id="page-work" style="display:none;">
    <h2 style="font-family:${titleFont};font-size:1.5rem;margin-bottom:4px;color:${fg};">Selected Work</h2>
    <p style="font-size:0.875rem;color:${muted};margin-bottom:16px;">Click a project to view the full case study.</p>
    <input type="text" id="work-search" onkeyup="searchWork()" placeholder="Search projects…" style="width:100%;padding:8px 12px;border-radius:${r}px;background:${cardBg};border:${border} 1px solid;color:${fg};font-size:0.75rem;margin-bottom:12px;outline:none;" />
    ${domainFilters}
    <div id="work-grid" style="display:${s.template === "grid" ? "grid" : "flex"};${s.template === "grid" ? "grid-template-columns:repeat(auto-fill,minmax(280px,1fr));" : "flex-direction:column;"}gap:12px;">
      ${workProjects || '<p style="color:' + muted + ';">No projects yet.</p>'}
    </div>
  </div>`;

  // ---------- Case study pages ----------
  const caseStudyPages = s.projects.map((p) => {
    const cs = p.caseStudy;
    const thumb = p.thumbnail ? `<img src="${p.thumbnail}" alt="${escapeHtml(p.name)}" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:${r}px;margin-bottom:20px;" />` : "";

    // Metrics grid
    let metricsHtml = "";
    if (cs?.metrics) {
      const metrics = cs.metrics.split(",").map(m => m.trim()).filter(Boolean);
      const metricCells = metrics.map(m => {
        const match = m.match(/^([+\-]?)(\d+\.?\d*)\s*(%|x|k|m|M)?\s*(.*)$/);
        if (match) {
          return `<div><div style="font-family:${serif};font-size:1.25rem;color:${fg};">${match[1]}${match[2]}${match[3] || ""}</div>${match[4] ? `<div style="font-size:0.5625rem;color:${muted};">${escapeHtml(match[4].trim())}</div>` : ""}</div>`;
        }
        return `<div><div style="font-family:${serif};font-size:1.25rem;color:${fg};">${escapeHtml(m)}</div></div>`;
      }).join("");
      metricsHtml = `<div style="margin-bottom:20px;padding:16px;border-radius:${r}px;background:${accent}11;border:${accent}33 1px solid;"><div style="font-family:${mono};font-size:0.5625rem;color:${accent};margin-bottom:8px;">RESULTS</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:12px;">${metricCells}</div></div>`;
    }

    // Key decisions
    let decisionsHtml = "";
    if (cs?.keyDecisions && cs.keyDecisions.length > 0) {
      decisionsHtml = `<div style="margin-bottom:20px;"><div class="section-label">Key Decisions</div><div style="display:flex;flex-direction:column;gap:8px;">${cs.keyDecisions.map(d => `<div style="padding:12px;border-radius:${r}px;background:${cardBg};border:${border} 1px solid;"><div style="font-size:0.875rem;font-weight:500;color:${fg};margin-bottom:4px;">${escapeHtml(d.decision)}</div><div style="font-size:0.6875rem;color:${muted};line-height:1.5;">${escapeHtml(d.rationale)}</div></div>`).join("")}</div></div>`;
    }

    // Gallery placeholder
    let galleryHtml = "";
    if (cs?.approach) {
      galleryHtml = `<div style="margin-bottom:20px;"><div class="section-label">Gallery</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">${[0,1,2].map(i => `<div style="aspect-ratio:4/3;border-radius:${r}px;background:${cardBg};border:${border} 1px dashed;display:flex;align-items:center;justify-content:center;"><span style="font-family:${mono};font-size:0.5rem;color:${muted};opacity:0.4;">${["Process","Wireframe","Final"][i]}</span></div>`).join("")}</div></div>`;
    }

    // Testimonial
    let testimonialHtml = "";
    if (cs?.testimonial) {
      testimonialHtml = `<div style="padding:16px;border-radius:${r}px;background:${accent}08;border:${accent}22 1px solid;margin-bottom:20px;"><div style="font-family:${serif};font-size:1rem;font-style:italic;color:${fg};margin-bottom:8px;">"${escapeHtml(cs.testimonial)}"</div>${cs.testimonialAuthor ? `<div style="font-family:${mono};font-size:0.625rem;color:${accent};">— ${escapeHtml(cs.testimonialAuthor)}</div>` : ""}</div>`;
    }

    // Drop cap on problem
    let problemHtml = "";
    if (cs?.problem) {
      const first = escapeHtml(cs.problem.charAt(0));
      const rest = escapeHtml(cs.problem.slice(1));
      problemHtml = `<div style="margin-bottom:20px;"><div class="section-label">The Problem</div><p style="font-size:0.875rem;line-height:1.7;color:${muted};"><span style="font-family:${serif};float:left;font-size:1.875rem;line-height:1;margin-right:6px;margin-top:2px;color:${accent};">${first}</span>${rest}</p></div>`;
    }

    const idx = s.projects.indexOf(p);
    const prevLink = idx > 0 ? `<a onclick="atlasNav('case-study','${escapeHtml(s.projects[idx - 1].slug)}')" style="font-family:${mono};font-size:0.625rem;color:${muted};cursor:pointer;">← ${escapeHtml(s.projects[idx - 1].name)}</a>` : "";
    const nextLink = idx < s.projects.length - 1 ? `<a onclick="atlasNav('case-study','${escapeHtml(s.projects[idx + 1].slug)}')" style="font-family:${mono};font-size:0.625rem;color:${muted};cursor:pointer;">${escapeHtml(s.projects[idx + 1].name)} →</a>` : "";

    return `
    <div class="atlas-page" id="page-cs-${escapeHtml(p.slug)}" style="display:none;">
      <div style="display:flex;gap:8px;margin-bottom:16px;font-family:${mono};font-size:0.625rem;color:${muted};">
        <a onclick="atlasNav('home')" style="cursor:pointer;">Home</a><span>/</span>
        <a onclick="atlasNav('work')" style="cursor:pointer;">Work</a><span>/</span>
        <span style="color:${accent};">${escapeHtml(p.name)}</span>
      </div>
      <h2 style="font-family:${titleFont};font-size:1.5rem;margin-bottom:4px;color:${fg};">${escapeHtml(p.name)}</h2>
      <div style="font-size:0.6875rem;color:${muted};margin-bottom:16px;">${escapeHtml(p.role)}${p.outcome ? ` · ${escapeHtml(p.outcome)}` : ""}</div>
      ${thumb}
      ${metricsHtml}
      ${problemHtml}
      ${cs?.approach ? `<div style="margin-bottom:20px;"><div class="section-label">Approach</div><p style="font-size:0.875rem;line-height:1.7;color:${muted};">${escapeHtml(cs.approach)}</p></div>` : ""}
      ${decisionsHtml}
      ${galleryHtml}
      ${cs?.outcome ? `<div style="margin-bottom:20px;"><div class="section-label">Outcome</div><p style="font-size:0.875rem;line-height:1.7;color:${muted};">${escapeHtml(cs.outcome)}</p></div>` : ""}
      ${cs?.reflection ? `<div style="margin-bottom:20px;"><div class="section-label">What I Learned</div><p style="font-size:0.875rem;line-height:1.7;color:${muted};">${escapeHtml(cs.reflection)}</p></div>` : ""}
      ${testimonialHtml}
      <div style="display:flex;justify-content:space-between;padding-top:16px;border-top:${border} 1px solid;margin-top:24px;">${prevLink}${nextLink}</div>
    </div>`;
  }).join("");

  // ---------- About page ----------
  const aboutSectionsHtml = s.sections.map((sec: any) => {
    const st = sec.type;
    if (st === "experience-timeline") {
      const items = sec.items.map((item: any) => `
        <div style="position:relative;padding-left:20px;border-left:2px solid ${accent}33;margin-bottom:12px;">
          <div style="position:absolute;left:-5px;top:4px;width:10px;height:10px;border-radius:50%;background:${accent};"></div>
          <div style="display:flex;justify-content:space-between;margin-bottom:2px;">
            <span style="font-size:0.875rem;font-weight:500;color:${fg};">${escapeHtml(item.title)}</span>
            <span style="font-family:${mono};font-size:0.625rem;color:${muted};">${escapeHtml(item.period || "")}</span>
          </div>
          <div style="font-size:0.6875rem;color:${accent};margin-bottom:4px;">${escapeHtml(item.org || "")}</div>
          ${item.bullets ? `<ul style="list-style:none;margin-bottom:4px;">${item.bullets.map((b: string) => `<li style="font-size:0.6875rem;color:${muted};">· ${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
          ${item.description ? `<p style="font-size:0.6875rem;color:${muted};">${escapeHtml(item.description)}</p>` : ""}
          ${item.metric ? `<span style="display:inline-block;padding:2px 8px;font-family:${mono};font-size:0.5625rem;border-radius:4px;background:${accent}1a;color:${accent};">${escapeHtml(item.metric)}</span>` : ""}
        </div>`).join("");
      return `<section><div class="section-label">${escapeHtml(sec.title)}</div>${items}</section>`;
    }
    if (st === "skills-matrix") {
      const categories: Record<string, any[]> = {};
      sec.items.forEach((item: any) => {
        const cat = item.skillCategory || item.org || "Other";
        if (!categories[cat]) categories[cat] = [];
        categories[cat].push(item);
      });
      const catHtml = Object.entries(categories).map(([cat, items]) => {
        const skills = items.map((item: any) => {
          const dots = item.skillLevel === "expert" ? 4 : item.skillLevel === "advanced" ? 3 : item.skillLevel === "intermediate" ? 2 : 1;
          const dotHtml = [0,1,2,3].map(d => `<div style="width:6px;height:6px;border-radius:50%;background:${d < dots ? accent : accent + "22"};"></div>`).join("");
          return `<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;"><span style="font-size:0.75rem;color:${fg};flex:1;">${escapeHtml(item.skillName || item.title)}</span><div style="display:flex;gap:2px;">${dotHtml}</div><span style="font-size:0.5625rem;color:${muted};width:60px;text-align:right;">${escapeHtml(item.skillLevel || item.description || "")}</span></div>`;
        }).join("");
        return `<div style="margin-bottom:12px;"><div style="font-family:${mono};font-size:0.625rem;color:${muted};margin-bottom:6px;">${escapeHtml(cat)}</div>${skills}</div>`;
      }).join("");
      return `<section><div class="section-label">${escapeHtml(sec.title)}</div>${catHtml}</section>`;
    }
    if (st === "currently-building") {
      const items = sec.items.map((item: any) => {
        const label = item.buildingType === "learning" ? "Learning" : item.buildingType === "exploring" ? "Exploring" : "Building";
        return `<div style="display:flex;gap:8px;padding:12px;border-radius:${r}px;background:${cardBg};border:${border} 1px solid;margin-bottom:8px;"><span style="font-family:${mono};font-size:0.5625rem;padding:2px 6px;border-radius:4px;background:${accent}22;color:${accent};flex-shrink:0;">${label}</span><span style="font-size:0.875rem;color:${fg};">${escapeHtml(item.description)}</span></div>`;
      }).join("");
      return `<section><div class="section-label">${escapeHtml(sec.title)}</div>${items}</section>`;
    }
    if (st === "writing") {
      const items = sec.items.map((item: any) => `<div style="padding:12px;border-radius:${r}px;background:${cardBg};border:${border} 1px solid;margin-bottom:8px;"><div style="display:flex;justify-content:space-between;margin-bottom:2px;"><span style="font-size:0.875rem;font-weight:500;color:${fg};">${escapeHtml(item.title)}</span><span style="font-family:${mono};font-size:0.5625rem;color:${muted};">${escapeHtml(item.date || item.period || "")}</span></div><div style="font-size:0.625rem;color:${accent};">${escapeHtml(item.org || "")}</div>${item.excerpt ? `<p style="font-size:0.6875rem;color:${muted};margin-top:4px;">${escapeHtml(item.excerpt)}</p>` : ""}</div>`).join("");
      return `<section><div class="section-label">${escapeHtml(sec.title)}</div>${items}</section>`;
    }
    if (st === "side-projects") {
      const items = sec.items.map((item: any) => `<div style="padding:12px;border-radius:${r}px;background:${cardBg};border:${border} 1px solid;"><div style="font-size:0.875rem;font-weight:500;color:${fg};margin-bottom:4px;">${escapeHtml(item.title)}</div><p style="font-size:0.625rem;color:${muted};margin-bottom:8px;">${escapeHtml(item.description)}</p>${item.techStack ? `<div style="display:flex;flex-wrap:wrap;gap:4px;">${item.techStack.split(",").map((t: string) => `<span style="padding:2px 6px;font-family:${mono};font-size:0.5rem;border-radius:4px;background:${accent}15;color:${accent};">${escapeHtml(t.trim())}</span>`).join("")}</div>` : ""}</div>`).join("");
      return `<section><div class="section-label">${escapeHtml(sec.title)}</div><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">${items}</div></section>`;
    }
    // Default sections
    const items = sec.items.map((item: any) => `<div style="display:flex;gap:8px;padding:10px;border-radius:${r}px;background:${cardBg};border:${border} 1px solid;margin-bottom:8px;"><div style="width:2px;align-self:stretch;border-radius:999px;background:${accent};flex-shrink:0;"></div><div><div style="font-size:0.875rem;font-weight:500;color:${fg};">${escapeHtml(item.title)}</div><div style="font-size:0.625rem;color:${muted};">${escapeHtml(item.org)}${item.period ? ` · ${escapeHtml(item.period)}` : ""}</div>${item.description ? `<p style="font-size:0.6875rem;color:${muted};margin-top:4px;">${escapeHtml(item.description)}</p>` : ""}</div></div>`).join("");
    return `<section><div class="section-label">${escapeHtml(sec.title)}</div>${items}</section>`;
  }).join("");

  const aboutPage = `
  <div class="atlas-page" id="page-about" style="display:none;">
    <h2 style="font-family:${titleFont};font-size:1.5rem;margin-bottom:16px;color:${fg};">About</h2>
    ${s.aboutLong ? `<section><div class="section-label">Bio</div><p class="about">${escapeHtml(s.aboutLong)}</p></section>` : s.about ? `<section><div class="section-label">About</div><p class="about">${escapeHtml(s.about)}</p></section>` : ""}
    ${s.philosophy ? `<section><div class="section-label">Philosophy</div><p class="about">${escapeHtml(s.philosophy)}</p></section>` : ""}
    ${s.process ? `<section><div class="section-label">How I Work</div><p class="about">${escapeHtml(s.process)}</p></section>` : ""}
    ${s.skills.length ? `<section><div class="section-label">Skills</div><div class="skills">${skillsHtml}</div></section>` : ""}
    ${aboutSectionsHtml}
  </div>`;

  // ---------- Contact page (with form) ----------
  const contactPage = `
  <div class="atlas-page" id="page-contact" style="display:none;">
    <h2 style="font-family:${titleFont};font-size:1.5rem;margin-bottom:16px;color:${fg};">Contact</h2>
    ${s.availability ? `<div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;"><span style="width:8px;height:8px;border-radius:50%;background:${accent};animation:pulse 2s infinite;"></span><span style="font-size:0.875rem;color:${fg};">${escapeHtml(s.availability)}</span></div>` : ""}
    ${s.email ? `<div style="margin-bottom:16px;"><div class="section-label">Email</div><div style="font-size:0.875rem;color:${fg};"><a href="mailto:${escapeHtml(s.email)}" style="color:${accent};text-decoration:none;">${escapeHtml(s.email)}</a></div></div>` : ""}
    ${s.location ? `<div style="margin-bottom:16px;"><div class="section-label">Location</div><div style="font-size:0.875rem;color:${fg};">${escapeHtml(s.location)}</div></div>` : ""}

    <!-- Contact form -->
    <form id="contact-form" onsubmit="return submitContactForm()" style="margin-top:24px;">
      <div style="margin-bottom:12px;">
        <label for="cf-name" style="display:block;font-family:${mono};font-size:0.625rem;color:${accent};text-transform:uppercase;letter-spacing:0.15em;margin-bottom:4px;">Name</label>
        <input type="text" id="cf-name" required style="width:100%;padding:10px 12px;border-radius:${r}px;background:${cardBg};border:${border} 1px solid;color:${fg};font-family:${bodyFont};font-size:0.875rem;outline:none;" />
      </div>
      <div style="margin-bottom:12px;">
        <label for="cf-email" style="display:block;font-family:${mono};font-size:0.625rem;color:${accent};text-transform:uppercase;letter-spacing:0.15em;margin-bottom:4px;">Email</label>
        <input type="email" id="cf-email" required style="width:100%;padding:10px 12px;border-radius:${r}px;background:${cardBg};border:${border} 1px solid;color:${fg};font-family:${bodyFont};font-size:0.875rem;outline:none;" />
      </div>
      <div style="margin-bottom:12px;">
        <label for="cf-msg" style="display:block;font-family:${mono};font-size:0.625rem;color:${accent};text-transform:uppercase;letter-spacing:0.15em;margin-bottom:4px;">Message</label>
        <textarea id="cf-msg" required rows="4" style="width:100%;padding:10px 12px;border-radius:${r}px;background:${cardBg};border:${border} 1px solid;color:${fg};font-family:${bodyFont};font-size:0.875rem;outline:none;resize:vertical;"></textarea>
      </div>
      <button type="submit" style="display:inline-block;padding:12px 24px;background:${accent};color:${accentText};border:none;border-radius:${r}px;font-family:${bodyFont};font-size:0.9375rem;font-weight:500;cursor:pointer;">Send message</button>
    </form>
    <div id="contact-success" style="display:none;padding:16px;border-radius:${r}px;background:${accent}11;border:${accent}33 1px solid;margin-top:16px;">
      <div style="font-family:${titleFont};font-size:1rem;color:${fg};margin-bottom:4px;">Thanks for reaching out.</div>
      <div style="font-size:0.875rem;color:${muted};">Your message has been sent. I'll get back to you within 48 hours.</div>
    </div>
  </div>`;

  // ---------- SEO helpers ----------

  // Generate an OG image SVG as a data URI for a given title + subtitle
  function ogImage(title: string, subtitle: string, label: string = "PORTFOLIO"): string {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${bg}"/><stop offset="100%" stop-color="${cardBg}"/></linearGradient>
    <radialGradient id="glow" cx="30%" cy="30%" r="60%"><stop offset="0%" stop-color="${accent}" stop-opacity="0.12"/><stop offset="100%" stop-color="${accent}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <text x="80" y="120" font-family="monospace" font-size="14" fill="${accent}" letter-spacing="3" opacity="0.6">${escapeHtml(label)}</text>
  <text x="80" y="320" font-family="serif" font-size="56" fill="${fg}">${escapeHtml(title.slice(0, 50))}</text>
  <text x="80" y="390" font-family="serif" font-size="24" fill="${muted}" font-style="italic">${escapeHtml(subtitle.slice(0, 70))}</text>
  <rect x="80" y="560" width="120" height="2" fill="${accent}" opacity="0.5"/>
  <text x="80" y="595" font-family="monospace" font-size="12" fill="${muted}" letter-spacing="2">atlas.so</text>
</svg>`;
    return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
  }

  const homeOgImage = ogImage(s.heroHeadline || "Portfolio", s.heroSubhead || s.about || "", "PORTFOLIO · BUILT WITH ATLAS");

  // Per-project OG images
  const projectOgImages: Record<string, string> = {};
  s.projects.forEach(p => {
    projectOgImages[p.slug] = ogImage(p.name, p.outcome || p.role || "", "CASE STUDY");
  });

  // JSON-LD Person schema (home page)
  const personSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: s.heroHeadline || s.title,
    description: s.about || s.heroSubhead,
    email: s.email ? `mailto:${s.email}` : undefined,
    address: s.location ? { "@type": "PostalAddress", addressLocality: s.location } : undefined,
    knowsAbout: s.skills,
  });

  // JSON-LD CreativeWork schema per project
  const projectSchemas = s.projects.map(p => ({
    slug: p.slug,
    schema: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: p.name,
      creator: { "@type": "Person", name: s.heroHeadline || s.title },
      description: p.caseStudy?.problem || p.outcome,
      about: p.role,
    }),
  }));

  // JSON-LD BreadcrumbList per project
  const breadcrumbSchemas = s.projects.map(p => ({
    slug: p.slug,
    schema: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "#home" },
        { "@type": "ListItem", position: 2, name: "Work", item: "#work" },
        { "@type": "ListItem", position: 3, name: p.name },
      ],
    }),
  }));

  // Sitemap XML (embedded as a comment + downloadable link)
  const siteUrl = s.publishedSlug ? `https://atlas.so/${s.publishedSlug}` : "https://your-portfolio.com";
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteUrl}/#home</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>
  <url><loc>${siteUrl}/#work</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>
  <url><loc>${siteUrl}/#about</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>${siteUrl}/#contact</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>
${s.projects.map(p => `  <url><loc>${siteUrl}/#work/${p.slug}</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>`).join("\n")}
</urlset>`;

  const robotsTxt = `User-agent: *
Allow: /
Sitemap: ${siteUrl}/sitemap.xml`;

  // Meta tags that update per page via JS
  const perPageMeta = `
  <meta property="og:title" id="og-title" content="${escapeHtml(s.heroHeadline || s.title)}" />
  <meta property="og:description" id="og-desc" content="${escapeHtml(s.heroSubhead || s.about || '')}" />
  <meta property="og:image" id="og-image" content="${homeOgImage}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${escapeHtml(s.heroHeadline || 'Portfolio')}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" id="tw-title" content="${escapeHtml(s.heroHeadline || s.title)}" />
  <meta name="twitter:description" id="tw-desc" content="${escapeHtml(s.heroSubhead || s.about || '')}" />
  <meta name="twitter:image" id="tw-image" content="${homeOgImage}" />
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90' font-family='serif'>${escapeHtml((s.heroHeadline || "A").charAt(0))}</text></svg>" />
  <link rel="sitemap" type="application/xml" href="data:application/xml;base64,${btoa(sitemapXml)}" />
  <script type="application/ld+json" id="ld-person">${personSchema}</script>`;

  // Per-project JSON-LD scripts (hidden, activated on nav)
  const projectLdScripts = s.projects.map(p => {
    const ps = projectSchemas.find(x => x.slug === p.slug);
    const bs = breadcrumbSchemas.find(x => x.slug === p.slug);
    return `<script type="application/ld+json" id="ld-cs-${p.slug}" style="display:none;">${ps?.schema}</script>
<script type="application/ld+json" id="ld-bc-${p.slug}" style="display:none;">${bs?.schema}</script>`;
  }).join("\n  ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(s.heroHeadline || s.title)}</title>
<meta name="description" content="${escapeHtml(s.heroSubhead || s.about || '')}" />
<meta name="author" content="${escapeHtml(s.heroHeadline || s.title)}" />
<meta name="keywords" content="${escapeHtml(s.skills.join(', '))}" />
${perPageMeta}
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { background:${bg}; color:${fg}; font-family:${bodyFont}; line-height:1.6; padding:40px 24px; }
  .container { max-width:${containerMax}; margin:0 auto; }
  h1 { font-family:${titleFont}; font-size:${titleSize}; line-height:1.02; letter-spacing:-0.025em; font-weight:${s.template === "brutalist" ? "500" : "400"};${s.template === "brutalist" ? "text-transform:uppercase;" : ""} }
  h2 { font-family:${titleFont}; }
  .subhead { font-family:${bodyFont}; font-size:1.125rem; color:${muted}; margin-top:12px; max-width:560px; }
  .section-label { font-family:${mono}; font-size:0.6875rem; text-transform:uppercase; letter-spacing:0.18em; color:${accent}; margin-bottom:8px; }
  .about { font-family:${bodyFont}; font-size:0.9375rem; color:${muted}; line-height:1.7; margin:8px 0 0 0; }
  .skills { display:flex; flex-wrap:wrap; gap:8px; }
  .cta { display:inline-block; margin-top:32px; padding:12px 24px; background:${accent}; color:${accentText}; border-radius:${r}px; font-family:${bodyFont}; font-size:0.9375rem; font-weight:500; text-decoration:none; cursor:pointer; }
  section { margin-top:40px; }
  footer { margin-top:80px; padding-top:24px; border-top:${border} 1px solid; font-family:${mono}; font-size:0.6875rem; color:${muted}; text-transform:uppercase; letter-spacing:0.15em; }
  a { cursor:pointer; }
  .nav-link.active { background:${accent}11 !important; color:${accent} !important; }
  @keyframes blink { 0%,50% { opacity:1; } 51%,100% { opacity:0; } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
  @media (max-width:640px) { body { padding:20px 16px; } .container { max-width:100%; } h1 { font-size:2rem !important; } }

  /* Accessibility: focus indicators */
  a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible {
    outline: 2px solid ${accent}; outline-offset: 2px;
  }
  /* Reduced motion */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
  }

  /* Print styles */
  @media print {
    body { padding: 0; background: #fff !important; color: #000 !important; font-size: 12px; }
    .container { max-width: 100% !important; }
    nav, #back-to-top, .cta { display: none !important; }
    .atlas-page { display: block !important; page-break-after: always; }
    .atlas-page:last-child { page-break-after: auto; }
    h1, h2, h3 { color: #000 !important; }
    p, div, span, li { color: #333 !important; }
    .section-label { color: #666 !important; }
    a { text-decoration: underline; color: #000 !important; }
    img { max-width: 100% !important; }
  }

  /* Density */
  section { margin-top: ${sectionGap}; }

  /* Animated background */
  ${s.background === "mesh" ? `
  body::before { content:''; position:fixed; inset:0; z-index:-1; background:
    radial-gradient(circle at 20% 30%, ${accent}15, transparent 40%),
    radial-gradient(circle at 80% 70%, ${accent}10, transparent 40%);
    animation: meshShift 15s ease-in-out infinite alternate; }
  @keyframes meshShift { 0% { transform: scale(1) rotate(0deg); } 100% { transform: scale(1.2) rotate(5deg); } }
  ` : ""}
  ${s.background === "particles" ? `
  body::before { content:''; position:fixed; inset:0; z-index:-1; opacity:0.15;
    background-image: radial-gradient(circle, ${accent} 1px, transparent 1px);
    background-size: 30px 30px; animation: particleDrift 20s linear infinite; }
  @keyframes particleDrift { 0% { background-position: 0 0; } 100% { background-position: 30px 30px; } }
  ` : ""}
  ${s.background === "grid-pulse" ? `
  body::before { content:''; position:fixed; inset:0; z-index:-1;
    background-image: linear-gradient(${accent}08 1px, transparent 1px), linear-gradient(90deg, ${accent}08 1px, transparent 1px);
    background-size: 50px 50px; animation: gridPulse 4s ease-in-out infinite; }
  @keyframes gridPulse { 0%,100% { opacity: 0.5; } 50% { opacity: 1; } }
  ` : ""}
  ${s.background === "noise" ? `
  body::after { content:''; position:fixed; inset:0; z-index:-1; opacity:0.03; pointer-events:none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
  ` : ""}

  /* Custom CSS from user */
  ${s.customCss || ""}
</style>
</head>
<body>
<div class="container">
  ${navHtml}

  ${homePage}
  ${workPage}
  ${caseStudyPages}
  ${aboutPage}
  ${contactPage}

  <footer>Built with Atlas</footer>
</div>
${projectLdScripts}
<!-- sitemap.xml (download and host at your domain root):
${sitemapXml}
-->
<!-- robots.txt (download and host at your domain root):
${robotsTxt}
-->
<div id="back-to-top" onclick="window.scrollTo({top:0,behavior:'smooth'})" style="position:fixed;bottom:24px;right:24px;width:40px;height:40px;border-radius:50%;background:${accent};color:${accentText};display:none;align-items:center;justify-content:center;cursor:pointer;font-size:1.125rem;box-shadow:0 4px 12px rgba(0,0,0,0.3);z-index:100;">↑</div>
<script>
  // Per-project OG images for JS-based meta updates
  var projectOg = ${JSON.stringify(projectOgImages)};
  var projectTitles = ${JSON.stringify(Object.fromEntries(s.projects.map((p) => [p.slug, p.name])))};
  var projectDescs = ${JSON.stringify(Object.fromEntries(s.projects.map((p) => [p.slug, p.outcome || p.role || ""])))};

  function atlasNav(page, slug) {
    document.querySelectorAll('.atlas-page').forEach(function(el) { el.style.display = 'none'; });
    if (page === 'case-study' && slug) {
      var el = document.getElementById('page-cs-' + slug);
      if (el) el.style.display = 'block';
      // Update meta tags for this case study
      var title = projectTitles[slug] || 'Case Study';
      var desc = projectDescs[slug] || '';
      var ogImg = projectOg[slug] || '';
      document.title = title + ' — Case Study';
      document.getElementById('og-title').setAttribute('content', title);
      document.getElementById('og-desc').setAttribute('content', desc);
      document.getElementById('og-image').setAttribute('content', ogImg);
      document.getElementById('tw-title').setAttribute('content', title);
      document.getElementById('tw-desc').setAttribute('content', desc);
      document.getElementById('tw-image').setAttribute('content', ogImg);
      // Show project-specific JSON-LD
      document.querySelectorAll('script[type="application/ld+json"]').forEach(function(s) { s.style.display = 'none'; });
      var ldCs = document.getElementById('ld-cs-' + slug);
      var ldBc = document.getElementById('ld-bc-' + slug);
      if (ldCs) ldCs.style.display = '';
      if (ldBc) ldBc.style.display = '';
      var ldPerson = document.getElementById('ld-person');
      if (ldPerson) ldPerson.style.display = '';
    } else {
      var el = document.getElementById('page-' + page);
      if (el) el.style.display = 'block';
      // Restore home/page meta
      var pageTitles = { home: '${escapeHtml(s.heroHeadline || s.title)}', work: 'Selected Work — ${escapeHtml(s.heroHeadline || s.title)}', about: 'About — ${escapeHtml(s.heroHeadline || s.title)}', contact: 'Contact — ${escapeHtml(s.heroHeadline || s.title)}' };
      var pageDescs = { home: '${escapeHtml(s.heroSubhead || s.about || '')}', work: 'Selected work and case studies.', about: '${escapeHtml(s.aboutLong || s.about || '')}', contact: 'Get in touch.' };
      document.title = pageTitles[page] || '${escapeHtml(s.heroHeadline || s.title)}';
      document.getElementById('og-title').setAttribute('content', pageTitles[page] || '${escapeHtml(s.heroHeadline || s.title)}');
      document.getElementById('og-desc').setAttribute('content', pageDescs[page] || '');
      document.getElementById('og-image').setAttribute('content', '${homeOgImage}');
      document.getElementById('tw-title').setAttribute('content', pageTitles[page] || '${escapeHtml(s.heroHeadline || s.title)}');
      document.getElementById('tw-desc').setAttribute('content', pageDescs[page] || '');
      document.getElementById('tw-image').setAttribute('content', '${homeOgImage}');
      // Show only Person schema
      document.querySelectorAll('script[type="application/ld+json"]').forEach(function(s) { s.style.display = 'none'; });
      var ldPerson = document.getElementById('ld-person');
      if (ldPerson) ldPerson.style.display = '';
    }
    document.querySelectorAll('.nav-link').forEach(function(link) {
      link.classList.remove('active');
      if (link.getAttribute('data-page') === page || (page === 'case-study' && link.getAttribute('data-page') === 'work')) {
        link.classList.add('active');
      }
    });
    window.scrollTo(0, 0);
  }

  function searchWork() {
    var q = document.getElementById('work-search').value.toLowerCase();
    var cards = document.querySelectorAll('.work-card');
    cards.forEach(function(card) {
      var name = card.getAttribute('data-name') || '';
      var role = card.getAttribute('data-role') || '';
      var tags = card.getAttribute('data-tags') || '';
      if (name.indexOf(q) !== -1 || role.indexOf(q) !== -1 || tags.indexOf(q) !== -1) { card.style.display = ''; }
      else { card.style.display = 'none'; }
    });
  }

  var currentFilter = 'all';
  function filterWork(domain) {
    currentFilter = domain;
    document.querySelectorAll('.filter-btn').forEach(function(btn) {
      btn.style.background = 'transparent'; btn.style.color = '${muted}'; btn.style.border = '${border} 1px solid'; btn.classList.remove('active');
    });
    var activeBtn = document.getElementById('filter-' + domain);
    if (activeBtn) { activeBtn.style.background = '${accent}22'; activeBtn.style.color = '${accent}'; activeBtn.style.border = '${accent}44 1px solid'; activeBtn.classList.add('active'); }
    var cards = document.querySelectorAll('.work-card');
    cards.forEach(function(card) {
      var tags = (card.getAttribute('data-tags') || '').split(',');
      if (domain === 'all' || tags.indexOf(domain) !== -1) { card.style.display = ''; }
      else { card.style.display = 'none'; }
    });
  }

  window.addEventListener('scroll', function() {
    var btn = document.getElementById('back-to-top');
    if (window.scrollY > 400) { btn.style.display = 'flex'; } else { btn.style.display = 'none'; }
  });

  document.querySelector('.nav-link[data-page="home"]').classList.add('active');

  // Contact form submission (mock)
  function submitContactForm() {
    var form = document.getElementById('contact-form');
    var success = document.getElementById('contact-success');
    if (form) form.style.display = 'none';
    if (success) success.style.display = 'block';
    return false;
  }
</script>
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
        description: "Complete multi-page site downloaded as HTML.",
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
