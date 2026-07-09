export interface PortfolioProject {
  name: string;
  role: string;
  outcome: string;
  thumbnail?: string; // data URI or null
}

export type TemplateId = "editorial" | "grid" | "minimal" | "brutalist";

export type ThemeId = "vermillion" | "ink" | "indigo" | "teal" | "rose";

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
];

export interface Portfolio {
  id: string;
  title: string;
  heroHeadline: string;
  heroSubhead: string;
  about: string;
  projects: PortfolioProject[];
  skills: string[];
  cta: string;
  template: TemplateId;
  theme: ThemeId;
  dark: boolean;
  radius: number;
  fontSize: number;
  createdAt: string;
  updatedAt: string;
}
