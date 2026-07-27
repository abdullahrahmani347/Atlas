// ---------- Project & Case Study ----------

export interface CaseStudyImage {
  id: string;
  type: "process" | "wireframe" | "final" | "metric" | "comparison";
  caption: string;
  dataUri?: string; // SVG data URI (generated)
}

export interface KeyDecision {
  id: string;
  decision: string;
  rationale: string;
}

export interface CaseStudy {
  problem: string;
  role: string;
  timeline: string;
  process: string;
  outcome: string;
  reflection: string;
  // New rich fields
  approach: string;           // 3-5 paragraphs — how you tackled it
  keyDecisions: KeyDecision[]; // 2-3 decision points with rationale
  gallery: CaseStudyImage[];   // 3-6 images
  testimonial?: string;        // optional quote
  testimonialAuthor?: string;
  metrics: string;             // quantified results summary
}

export interface PortfolioProject {
  name: string;
  role: string;
  outcome: string;
  thumbnail?: string;
  slug: string;
  caseStudy?: CaseStudy;
  tags?: string[];
}

// ---------- Sections ----------

export interface CustomSection {
  id: string;
  type: SectionType;
  title: string;
  items: SectionItem[];
}

export type SectionType =
  | "experience"
  | "education"
  | "awards"
  | "speaking"
  | "press"
  | "custom"
  | "experience-timeline"
  | "skills-matrix"
  | "currently-building"
  | "writing"
  | "side-projects";

export interface SectionItem {
  id: string;
  title: string;
  org: string;
  period: string;
  description: string;
  // Extended fields for rich sections
  metric?: string;          // For experience-timeline
  bullets?: string[];       // For experience-timeline
  // For skills-matrix
  skillCategory?: string;
  skillName?: string;
  skillLevel?: "expert" | "advanced" | "intermediate" | "beginner";
  // For writing/side-projects
  link?: string;
  excerpt?: string;
  techStack?: string;
  date?: string;
  // For currently-building
  buildingType?: "working" | "learning" | "exploring";
}

export const SECTION_TYPE_LABELS: Record<SectionType, string> = {
  experience: "Experience",
  education: "Education",
  awards: "Awards",
  speaking: "Speaking",
  press: "Press",
  custom: "Custom",
  "experience-timeline": "Experience Timeline",
  "skills-matrix": "Skills Matrix",
  "currently-building": "Currently Building",
  writing: "Writing & Talks",
  "side-projects": "Side Projects",
};

export const SECTION_TYPE_PLACEHOLDERS: Record<SectionType, { title: string; org: string; description: string }> = {
  experience: { title: "Senior Product Designer", org: "Acme Corp", description: "Led the design system overhaul." },
  education: { title: "BFA, Graphic Design", org: "RISD", description: "Graduated with honors." },
  awards: { title: "Best Portfolio 2025", org: "Awwwards", description: "Site of the Day, March 2025." },
  speaking: { title: "Designing for AI", org: "Config 2025", description: "30-minute talk on AI-native UX patterns." },
  press: { title: "Featured in Fast Company", org: "Fast Company", description: "Profile on AI-first design tools." },
  custom: { title: "Section title", org: "Organization", description: "Description goes here." },
  "experience-timeline": { title: "Senior Product Designer", org: "Acme Corp", description: "Led the design system overhaul." },
  "skills-matrix": { title: "Figma", org: "Design", description: "Expert" },
  "currently-building": { title: "Building", org: "", description: "A real-time collaboration tool for designers." },
  writing: { title: "Designing for Trust", org: "Smashing Magazine", description: "How to design interfaces people believe in." },
  "side-projects": { title: "Pace", org: "", description: "A minimalist running tracker. React Native + SQLite." },
};

// Rich section types that can be added via the section manager
export const RICH_SECTION_TYPES: SectionType[] = [
  "experience-timeline",
  "skills-matrix",
  "currently-building",
  "writing",
  "side-projects",
  "experience",
  "education",
  "awards",
  "speaking",
  "press",
];

// ---------- Pages ----------

export type PageId = "home" | "work" | "case-study" | "about" | "contact";

export interface PageMeta {
  id: PageId;
  label: string;
  navLabel: string;
}

export const PAGES: PageMeta[] = [
  { id: "home", label: "Home", navLabel: "Home" },
  { id: "work", label: "Selected Work", navLabel: "Work" },
  { id: "about", label: "About", navLabel: "About" },
  { id: "contact", label: "Contact", navLabel: "Contact" },
];

// ---------- Templates & Themes ----------

export type TemplateId = "editorial" | "grid" | "minimal" | "brutalist" | "magazine" | "classic" | "startup" | "photographer" | "terminal" | "writer";
export type ThemeId = "vermillion" | "ink" | "indigo" | "teal" | "rose";
export type ToneId = "confident" | "understated" | "bold" | "academic";
export type HeroStyle = "editorial" | "showcase" | "split" | "typewriter";

export const HERO_STYLES: { id: HeroStyle; name: string; description: string }[] = [
  { id: "editorial", name: "Editorial", description: "Large serif headline, asymmetric, minimal" },
  { id: "showcase", name: "Showcase", description: "Headline + featured project visual" },
  { id: "split", name: "Split", description: "Headline left, avatar/visual right" },
  { id: "typewriter", name: "Typewriter", description: "Headline types in character by character" },
];

export const TONES: { id: ToneId; name: string; description: string }[] = [
  { id: "confident", name: "Confident", description: "Direct, first-person, no hedging" },
  { id: "understated", name: "Understated", description: "Precise, few adjectives, facts do the work" },
  { id: "bold", name: "Bold", description: "Short sentences, strong verbs, end on outcome" },
  { id: "academic", name: "Academic", description: "Measured, contextual, evidence-led" },
];

export interface PortfolioTheme {
  name: string;
  primary: string;
  accent: string;
}

export const THEMES: Record<ThemeId, PortfolioTheme> = {
  vermillion: { name: "Vermillion", primary: "#FF5C39", accent: "#F2EFE6" },
  ink: { name: "Ink", primary: "#F2EFE6", accent: "#8A8794" },
  indigo: { name: "Indigo", primary: "#4A68FA", accent: "#F2EFE6" },
  teal: { name: "Teal", primary: "#2DD4BF", accent: "#F2EFE6" },
  rose: { name: "Rose", primary: "#E5484D", accent: "#F2EFE6" },
};

export const TEMPLATES: { id: TemplateId; name: string; description: string }[] = [
  { id: "editorial", name: "Editorial", description: "Serif, single column, generous whitespace" },
  { id: "grid", name: "Grid", description: "Two-column projects, tighter rhythm" },
  { id: "minimal", name: "Minimal", description: "Restrained, small type, lots of negative space" },
  { id: "brutalist", name: "Brutalist", description: "Mono, sharp corners, high contrast, raw" },
  { id: "magazine", name: "Magazine", description: "Bold serif, drop caps, pull quotes, multi-column" },
  { id: "classic", name: "Classic", description: "Centered, timeless, traditional portfolio" },
  { id: "startup", name: "Startup", description: "Bold sans, gradient accents, modern SaaS feel" },
  { id: "photographer", name: "Photographer", description: "Full-bleed images, minimal text, gallery-first" },
  { id: "terminal", name: "Terminal", description: "Green-on-black, monospace, code-block aesthetic" },
  { id: "writer", name: "Writer", description: "Ultra-minimal, wide margins, serif body, reading-first" },
];

export type FontPairId = "serif-sans" | "sans-mono" | "serif-mono" | "all-sans" | "all-mono";

export const FONT_PAIRS: { id: FontPairId; name: string; heading: string; body: string; description: string }[] = [
  { id: "serif-sans", name: "Serif + Sans", heading: "'Instrument Serif', Georgia, serif", body: "Inter, system-ui, sans-serif", description: "Editorial classic — serif headings, sans body" },
  { id: "sans-mono", name: "Sans + Mono", heading: "Inter, system-ui, sans-serif", body: "'JetBrains Mono', monospace", description: "Technical — sans headings, mono body" },
  { id: "serif-mono", name: "Serif + Mono", heading: "'Instrument Serif', Georgia, serif", body: "'JetBrains Mono', monospace", description: "Brutalist editorial — serif headings, mono body" },
  { id: "all-sans", name: "All Sans", heading: "Inter, system-ui, sans-serif", body: "Inter, system-ui, sans-serif", description: "Minimal modern — all sans-serif" },
  { id: "all-mono", name: "All Mono", heading: "'JetBrains Mono', monospace", body: "'JetBrains Mono', monospace", description: "Terminal — all monospace" },
];

export type DensityId = "comfortable" | "compact";
export type AnimationId = "none" | "subtle" | "bold";
export type BackgroundId = "none" | "mesh" | "particles" | "grid-pulse" | "noise";
export type LanguageId = "en" | "es" | "fr" | "de" | "ja" | "pt" | "zh";

export const BACKGROUNDS: { id: BackgroundId; name: string; description: string }[] = [
  { id: "none", name: "None", description: "Solid background" },
  { id: "mesh", name: "Gradient Mesh", description: "Animated gradient blobs" },
  { id: "particles", name: "Particles", description: "Floating dot field" },
  { id: "grid-pulse", name: "Grid Pulse", description: "Subtle grid lines that pulse" },
  { id: "noise", name: "Noise", description: "Film grain texture overlay" },
];

export const LANGUAGES: { id: LanguageId; name: string; flag: string }[] = [
  { id: "en", name: "English", flag: "🇬🇧" },
  { id: "es", name: "Español", flag: "🇪🇸" },
  { id: "fr", name: "Français", flag: "🇫🇷" },
  { id: "de", name: "Deutsch", flag: "🇩🇪" },
  { id: "ja", name: "日本語", flag: "🇯🇵" },
  { id: "pt", name: "Português", flag: "🇵🇹" },
  { id: "zh", name: "中文", flag: "🇨🇳" },
];

// ---------- Portfolio ----------

export interface Portfolio {
  id: string;
  title: string;
  heroHeadline: string;
  heroSubhead: string;
  about: string;
  aboutLong: string;
  philosophy: string;
  process: string;
  projects: PortfolioProject[];
  skills: string[];
  cta: string;
  email: string;
  location: string;
  availability: string;
  sections: CustomSection[];
  template: TemplateId;
  theme: ThemeId;
  customColor: string | null;
  fontPair: FontPairId;
  density: DensityId;
  animation: AnimationId;
  customCss: string;
  background: BackgroundId;
  language: LanguageId;
  dark: boolean;
  radius: number;
  fontSize: number;
  publishedSlug: string | null;
  tone: ToneId;
  createdAt: string;
  updatedAt: string;
}

// ---------- Utilities ----------

export function slugify(s: string): string {
  return (s || "project")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 50);
}
