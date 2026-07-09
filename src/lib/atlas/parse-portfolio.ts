// Parses the structured Atlas AI response into a portfolio preview object.

export interface PortfolioPreview {
  heroHeadline: string;
  heroSubhead: string;
  about: string;
  projects: { name: string; role: string; outcome: string }[];
  skills: string[];
  cta: string;
  raw: string;
}

const PLACEHOLDER: PortfolioPreview = {
  heroHeadline: "Design-led engineer shipping work that ships.",
  heroSubhead:
    "Atlas will draft your headline, about, projects, and CTA the moment you describe yourself above.",
  about:
    "Tell Atlas your role, your strongest project, and what you want next — and this panel fills with real portfolio copy in seconds.",
  projects: [
    {
      name: "Your strongest project",
      role: "Lead, IC, or co-founder",
      outcome: "[your strongest metric here]",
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

  const headline = get("HERO_HEADLINE");
  const subhead = get("HERO_SUBHEAD");
  const about = get("ABOUT");
  const cta = get("CTA");

  if (headline) out.heroHeadline = headline;
  if (subhead) out.heroSubhead = subhead;
  if (about) out.about = about;
  if (cta) out.cta = cta;

  // Projects
  const projectsBlock = raw.match(/PROJECTS:\s*([\s\S]*?)(?=\n\s*[A-Z_]+:|$)/i);
  if (projectsBlock) {
    const lines = projectsBlock[1]
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => /^\d+\./.test(l));
    const projects = lines
      .map((l) => {
        // Strip leading "1. "
        const body = l.replace(/^\d+\.\s*/, "");
        const parts = body.split(" — ").map((p) => p.trim());
        if (parts.length >= 3) {
          return { name: parts[0], role: parts[1], outcome: parts.slice(2).join(" — ") };
        }
        if (parts.length === 2) {
          return { name: parts[0], role: parts[1], outcome: "" };
        }
        return { name: body, role: "", outcome: "" };
      })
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
