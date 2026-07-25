// Parses the structured Atlas AI response into a portfolio preview object.
import type { CaseStudy, KeyDecision } from "./types";

export interface PortfolioPreview {
  heroHeadline: string;
  heroSubhead: string;
  about: string;
  aboutLong: string;
  philosophy: string;
  process: string;
  email: string;
  location: string;
  availability: string;
  projects: {
    name: string;
    role: string;
    outcome: string;
    slug: string;
    caseStudy?: CaseStudy;
  }[];
  skills: string[];
  cta: string;
  raw: string;
}

function slugify(s: string): string {
  return (s || "project")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 50);
}

function genId(): string {
  return Math.random().toString(36).slice(2, 10);
}

const PLACEHOLDER: PortfolioPreview = {
  heroHeadline: "Design-led engineer shipping work that ships.",
  heroSubhead:
    "Atlas will draft your headline, about, projects, and CTA the moment you describe yourself above.",
  about:
    "Tell Atlas your role, your strongest project, and what you want next — and this panel fills with real portfolio copy in seconds.",
  aboutLong: "",
  philosophy: "",
  process: "",
  email: "",
  location: "",
  availability: "",
  projects: [
    {
      name: "Your strongest project",
      role: "Lead, IC, or co-founder",
      outcome: "[your strongest metric here]",
      slug: "your-strongest-project",
    },
  ],
  skills: ["TypeScript", "React", "Node", "Design Systems"],
  cta: "Open to [your next role] — [your timeframe]",
  raw: "",
};

export function parsePortfolio(raw: string): PortfolioPreview {
  if (!raw) return PLACEHOLDER;

  const out: PortfolioPreview = { ...PLACEHOLDER, raw };

  const get = (key: string) => {
    const re = new RegExp(`${key}:\\s*([^\\n]+(?:\\n(?!\\s*[A-Z_]+:)[^\\n]+)*)`, "i");
    const m = raw.match(re);
    return m ? m[1].trim() : "";
  };

  // Simple fields
  const headline = get("HERO_HEADLINE");
  const subhead = get("HERO_SUBHEAD");
  const about = get("ABOUT");
  const aboutLong = get("ABOUT_LONG");
  const philosophy = get("PHILOSOPHY");
  const process = get("PROCESS");
  const email = get("EMAIL");
  const location = get("LOCATION");
  const availability = get("AVAILABILITY");
  const cta = get("CTA");

  if (headline) out.heroHeadline = headline;
  if (subhead) out.heroSubhead = subhead;
  if (about) out.about = about;
  if (aboutLong) out.aboutLong = aboutLong;
  if (philosophy) out.philosophy = philosophy;
  if (process) out.process = process;
  if (email) out.email = email;
  if (location) out.location = location;
  if (availability) out.availability = availability;
  if (cta) out.cta = cta;

  // Projects with case studies — parse the entire PROJECTS block
  const projectsBlock = raw.match(/PROJECTS:\s*([\s\S]*?)(?=\n\s*[A-Z_]+:|$)/i);
  if (projectsBlock) {
    const block = projectsBlock[1];

    // Split into project segments by looking for numbered lines
    const projectSegments: string[] = [];
    const lines = block.split("\n");
    let currentSegment = "";

    for (const line of lines) {
      if (/^\s*\d+\./.test(line)) {
        // New project
        if (currentSegment.trim()) projectSegments.push(currentSegment);
        currentSegment = line;
      } else {
        currentSegment += "\n" + line;
      }
    }
    if (currentSegment.trim()) projectSegments.push(currentSegment);

    const projects = projectSegments
      .map((segment) => parseProjectSegment(segment))
      .filter((p) => p.name);

    if (projects.length) out.projects = projects;
  }

  // Skills
  const skillsBlock = get("SKILLS");
  if (skillsBlock) {
    const skills = skillsBlock
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (skills.length) out.skills = skills;
  }

  return out;
}

function parseProjectSegment(segment: string): {
  name: string;
  role: string;
  outcome: string;
  slug: string;
  caseStudy?: CaseStudy;
} {
  const lines = segment.split("\n").map((l) => l.trim());

  // First line is the project header: "1. Name — Role — Outcome"
  const headerLine = lines[0] || "";
  const body = headerLine.replace(/^\d+\.\s*/, "");
  const parts = body.split(" — ").map((p) => p.trim());

  const name = parts[0] || body;
  const role = parts[1] || "";
  const outcome = parts.slice(2).join(" — ") || "";

  // Parse case study fields from subsequent lines
  const getField = (key: string): string => {
    const re = new RegExp(`${key}:\\s*(.+?)(?=\\n\\s*(?:PROBLEM|APPROACH|KEY_DECISION|METRICS|REFLECTION|TESTIMONIAL|\\d+\\.)|$)`, "is");
    const m = segment.match(re);
    return m ? m[1].trim() : "";
  };

  const problem = getField("PROBLEM");
  const approach = getField("APPROACH");
  const metrics = getField("METRICS");
  const reflection = getField("REFLECTION");
  const testimonialRaw = getField("TESTIMONIAL");

  // Parse KEY_DECISION lines (can be multiple)
  const keyDecisions: KeyDecision[] = [];
  const decisionRegex = /KEY_DECISION:\s*(.+?)\s*—\s*(.+?)(?=\n\s*(?:KEY_DECISION|METRICS|REFLECTION|TESTIMONIAL|\d+\.)|$)/gis;
  let decMatch;
  while ((decMatch = decisionRegex.exec(segment)) !== null) {
    keyDecisions.push({
      id: genId(),
      decision: decMatch[1].trim(),
      rationale: decMatch[2].trim(),
    });
  }

  // Parse testimonial "quote — Author Name, Title"
  let testimonial: string | undefined;
  let testimonialAuthor: string | undefined;
  if (testimonialRaw) {
    const tParts = testimonialRaw.split(" — ");
    testimonial = tParts[0].trim();
    testimonialAuthor = tParts.slice(1).join(" — ").trim() || undefined;
  }

  // Only create caseStudy if we have at least problem or approach
  const hasCaseStudy = problem || approach || metrics || reflection || keyDecisions.length > 0;

  // Auto-generate tags from project content
  const projectText = `${name} ${role} ${outcome} ${problem} ${approach} ${metrics}`.toLowerCase();
  const tagKeywords: Record<string, string[]> = {
    "Design": ["design", "ux", "ui", "figma", "brand", "visual", "identity", "typography"],
    "Engineering": ["engineer", "develop", "code", "api", "react", "node", "python", "backend", "frontend"],
    "Fintech": ["fintech", "finance", "payment", "checkout", "banking", "transaction"],
    "Health": ["health", "medical", "healthcare", "patient", "wellness"],
    "Media": ["media", "content", "video", "audio", "streaming", "publishing"],
    "Commerce": ["commerce", "retail", "shop", "store", "marketplace"],
  };
  const tags: string[] = [];
  for (const [tag, keywords] of Object.entries(tagKeywords)) {
    if (keywords.some(k => projectText.includes(k))) {
      tags.push(tag);
    }
  }

  return {
    name,
    role,
    outcome,
    slug: slugify(name),
    tags: tags.length > 0 ? tags : undefined,
    caseStudy: hasCaseStudy
      ? {
          problem: problem || "",
          role,
          timeline: "",
          process: "",
          approach: approach || "",
          outcome,
          reflection: reflection || "",
          keyDecisions,
          gallery: [],
          metrics: metrics || "",
          testimonial,
          testimonialAuthor,
        }
      : undefined,
  };
}
