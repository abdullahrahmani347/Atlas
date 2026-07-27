"use client";

import { create } from "zustand";
import type {
  Portfolio,
  PortfolioProject,
  CustomSection,
  SectionType,
  SectionItem,
  TemplateId,
  ThemeId,
  ToneId,
  HeroStyle,
  PageId,
  FontPairId,
  DensityId,
  AnimationId,
  BackgroundId,
  LanguageId,
} from "@/lib/atlas/types";
import { SECTION_TYPE_PLACEHOLDERS, slugify } from "@/lib/atlas/types";

interface PortfolioState {
  id: string | null;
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
  heroStyle: HeroStyle;

  // Preview page navigation
  currentPage: PageId;
  currentProjectSlug: string | null;
  navigateTo: (page: PageId, projectSlug?: string) => void;

  // Undo/redo
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;

  dirty: boolean;
  saving: boolean;
  publishing: boolean;
  savedPortfolios: Portfolio[];

  setField: <K extends keyof PortfolioState>(key: K, value: PortfolioState[K]) => void;
  setFromParsed: (data: Partial<PortfolioState>) => void;
  updateProject: (index: number, patch: Partial<PortfolioProject>) => void;
  addProject: () => void;
  removeProject: (index: number) => void;
  moveProject: (index: number, direction: "up" | "down") => void;
  setProjectThumbnail: (index: number, dataUri: string) => void;
  addSkill: (skill: string) => void;
  removeSkill: (index: number) => void;

  // Sections (F10)
  addSection: (type: SectionType) => void;
  removeSection: (sectionId: string) => void;
  moveSection: (sectionId: string, direction: "up" | "down") => void;
  updateSectionTitle: (sectionId: string, title: string) => void;
  addSectionItem: (sectionId: string) => void;
  removeSectionItem: (sectionId: string, itemIndex: number) => void;
  updateSectionItem: (sectionId: string, itemIndex: number, patch: Partial<SectionItem>) => void;

  // Import (F8)
  importFromText: (text: string) => Promise<boolean>;

  // Publish (F12)
  publish: () => Promise<{ url: string; alreadyPublished: boolean } | null>;

  // Persistence
  createPortfolio: () => Promise<string | null>;
  savePortfolio: () => Promise<boolean>;
  loadSavedPortfolios: () => Promise<void>;
  loadPortfolio: (id: string) => Promise<boolean>;
  deletePortfolio: (id: string) => Promise<void>;
  newPortfolio: () => void;
}

const EMPTY_STATE = {
  id: null,
  title: "Untitled portfolio",
  heroHeadline: "",
  heroSubhead: "",
  about: "",
  aboutLong: "",
  philosophy: "",
  process: "",
  projects: [] as PortfolioProject[],
  skills: [] as string[],
  cta: "",
  email: "",
  location: "",
  availability: "",
  sections: [] as CustomSection[],
  template: "editorial" as TemplateId,
  theme: "vermillion" as ThemeId,
  customColor: null as string | null,
  fontPair: "serif-sans" as FontPairId,
  density: "comfortable" as DensityId,
  animation: "subtle" as AnimationId,
  customCss: "",
  background: "none" as BackgroundId,
  language: "en" as LanguageId,
  dark: true,
  radius: 8,
  fontSize: 16,
  publishedSlug: null as string | null,
  tone: "confident" as ToneId,
  heroStyle: "editorial" as HeroStyle,
  currentPage: "home" as PageId,
  currentProjectSlug: null as string | null,
  dirty: false,
  saving: false,
  publishing: false,
  canUndo: false,
  canRedo: false,
};

// History stacks for undo/redo
const undoStack: Partial<PortfolioState>[] = [];
const redoStack: Partial<PortfolioState>[] = [];
const MAX_HISTORY = 30;

// Fields to snapshot for undo
const SNAPSHOT_KEYS: (keyof PortfolioState)[] = [
  "heroHeadline", "heroSubhead", "about", "aboutLong", "philosophy", "process",
  "projects", "skills", "cta", "sections", "email", "location", "availability",
  "template", "theme", "customColor", "fontPair", "density", "animation",
  "customCss", "dark", "radius", "fontSize", "tone", "heroStyle",
];

function snapshot(s: PortfolioState): Partial<PortfolioState> {
  const snap: any = {};
  for (const key of SNAPSHOT_KEYS) {
    snap[key] = s[key];
  }
  return snap;
}

function pushUndo(s: PortfolioState) {
  undoStack.push(snapshot(s));
  if (undoStack.length > MAX_HISTORY) undoStack.shift();
  redoStack.length = 0;
}

function genId(): string {
  return Math.random().toString(36).slice(2, 10);
}

export const usePortfolioStore = create<PortfolioState>((set, get) => ({
  ...EMPTY_STATE,
  savedPortfolios: [],

  setField: (key, value) => {
    pushUndo(get());
    set({ [key]: value, dirty: true, canUndo: true, canRedo: redoStack.length > 0 } as any);
  },

  undo: () => {
    const s = get();
    if (undoStack.length === 0) return;
    redoStack.push(snapshot(s));
    const prev = undoStack.pop()!;
    set({ ...prev, dirty: true, canUndo: undoStack.length > 0, canRedo: true } as any);
  },

  redo: () => {
    const s = get();
    if (redoStack.length === 0) return;
    undoStack.push(snapshot(s));
    const next = redoStack.pop()!;
    set({ ...next, dirty: true, canUndo: true, canRedo: redoStack.length > 0 } as any);
  },

  navigateTo: (page, projectSlug) =>
    set({ currentPage: page, currentProjectSlug: projectSlug ?? null }),

  setFromParsed: (data) =>
    set((s) => ({
      heroHeadline: data.heroHeadline !== undefined ? data.heroHeadline : "",
      heroSubhead: data.heroSubhead !== undefined ? data.heroSubhead : "",
      about: data.about !== undefined ? data.about : "",
      aboutLong: data.aboutLong !== undefined ? data.aboutLong : s.aboutLong,
      philosophy: data.philosophy !== undefined ? data.philosophy : s.philosophy,
      process: data.process !== undefined ? data.process : s.process,
      email: data.email !== undefined ? data.email : s.email,
      location: data.location !== undefined ? data.location : s.location,
      availability: data.availability !== undefined ? data.availability : s.availability,
      projects: data.projects !== undefined ? data.projects.map((p: PortfolioProject) => ({
        ...p,
        slug: p.slug || slugify(p.name),
      })) : [],
      skills: data.skills !== undefined ? data.skills : [],
      cta: data.cta !== undefined ? data.cta : "",
      id: data.id !== undefined ? data.id : s.id,
      title: data.title !== undefined ? data.title : s.title,
      sections: data.sections !== undefined ? data.sections : s.sections,
      template: data.template !== undefined ? data.template : s.template,
      theme: data.theme !== undefined ? data.theme : s.theme,
      dark: data.dark !== undefined ? data.dark : s.dark,
      radius: data.radius !== undefined ? data.radius : s.radius,
      fontSize: data.fontSize !== undefined ? data.fontSize : s.fontSize,
      publishedSlug: data.publishedSlug !== undefined ? data.publishedSlug : s.publishedSlug,
      tone: data.tone !== undefined ? data.tone : s.tone,
      heroStyle: data.heroStyle !== undefined ? data.heroStyle : s.heroStyle,
      currentPage: "home",
      currentProjectSlug: null,
      dirty: true,
      saving: false,
    })),

  updateProject: (index, patch) =>
    set((s) => {
      const projects = [...s.projects];
      const updated = { ...projects[index], ...patch };
      // Update slug if name changed and slug wasn't explicitly provided
      if (patch.name && !patch.slug) {
        updated.slug = slugify(patch.name);
      }
      projects[index] = updated;
      return { projects, dirty: true };
    }),

  addProject: () =>
    set((s) => ({
      projects: [
        ...s.projects,
        { name: "New project", role: "Your role", outcome: "", thumbnail: undefined, slug: slugify(`new-project-${s.projects.length + 1}`) },
      ],
      dirty: true,
    })),

  removeProject: (index) =>
    set((s) => ({
      projects: s.projects.filter((_, i) => i !== index),
      dirty: true,
    })),

  moveProject: (index, direction) =>
    set((s) => {
      const newIndex = direction === "up" ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= s.projects.length) return s;
      const projects = [...s.projects];
      [projects[index], projects[newIndex]] = [projects[newIndex], projects[index]];
      return { projects, dirty: true };
    }),

  setProjectThumbnail: (index, dataUri) =>
    set((s) => {
      const projects = [...s.projects];
      projects[index] = { ...projects[index], thumbnail: dataUri };
      return { projects, dirty: true };
    }),

  addSkill: (skill) =>
    set((s) => ({
      skills: s.skills.includes(skill) ? s.skills : [...s.skills, skill],
      dirty: true,
    })),

  removeSkill: (index) =>
    set((s) => ({
      skills: s.skills.filter((_, i) => i !== index),
      dirty: true,
    })),

  // ---------- Sections (F10) ----------
  addSection: (type) =>
    set((s) => {
      const ph = SECTION_TYPE_PLACEHOLDERS[type];
      const title = SECTION_TYPE_LABELS[type] || type;
      const baseItem = {
        id: genId(),
        title: ph.title,
        org: ph.org,
        period: "",
        description: ph.description,
      };

      // Add type-specific default fields
      let item: any = { ...baseItem };
      if (type === "experience-timeline") {
        item.period = "2023–2024";
        item.metric = "+34% activation";
        item.bullets = ["Led design system overhaul", "Shipped 12 features"];
      } else if (type === "skills-matrix") {
        item.skillCategory = ph.org;
        item.skillName = ph.title;
        item.skillLevel = "expert";
      } else if (type === "currently-building") {
        item.buildingType = "working";
      } else if (type === "writing") {
        item.date = "2024";
        item.excerpt = ph.description;
      } else if (type === "side-projects") {
        item.techStack = "React, Node";
      }

      const newSection: CustomSection = {
        id: genId(),
        type,
        title,
        items: [item],
      };
      return { sections: [...s.sections, newSection], dirty: true };
    }),

  removeSection: (sectionId) =>
    set((s) => ({
      sections: s.sections.filter((sec) => sec.id !== sectionId),
      dirty: true,
    })),

  moveSection: (sectionId, direction) =>
    set((s) => {
      const idx = s.sections.findIndex((sec) => sec.id === sectionId);
      if (idx === -1) return s;
      const newIdx = direction === "up" ? idx - 1 : idx + 1;
      if (newIdx < 0 || newIdx >= s.sections.length) return s;
      const sections = [...s.sections];
      [sections[idx], sections[newIdx]] = [sections[newIdx], sections[idx]];
      return { sections, dirty: true };
    }),

  updateSectionTitle: (sectionId, title) =>
    set((s) => ({
      sections: s.sections.map((sec) =>
        sec.id === sectionId ? { ...sec, title } : sec
      ),
      dirty: true,
    })),

  addSectionItem: (sectionId) =>
    set((s) => ({
      sections: s.sections.map((sec) =>
        sec.id === sectionId
          ? {
              ...sec,
              items: [
                ...sec.items,
                { id: genId(), title: "New entry", org: "", period: "", description: "" },
              ],
            }
          : sec
      ),
      dirty: true,
    })),

  removeSectionItem: (sectionId, itemIndex) =>
    set((s) => ({
      sections: s.sections.map((sec) =>
        sec.id === sectionId
          ? { ...sec, items: sec.items.filter((_, i) => i !== itemIndex) }
          : sec
      ),
      dirty: true,
    })),

  updateSectionItem: (sectionId, itemIndex, patch) =>
    set((s) => ({
      sections: s.sections.map((sec) =>
        sec.id === sectionId
          ? {
              ...sec,
              items: sec.items.map((item, i) =>
                i === itemIndex ? { ...item, ...patch } : item
              ),
            }
          : sec
      ),
      dirty: true,
    })),

  // ---------- Import (F8) ----------
  importFromText: async (text) => {
    set({ saving: true });
    try {
      const res = await fetch("/api/atlas/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.heroHeadline || data.about || data.projects?.length) {
        const s = get();
        set({
          heroHeadline: data.heroHeadline || s.heroHeadline,
          heroSubhead: data.heroSubhead || s.heroSubhead,
          about: data.about || s.about,
          projects: data.projects || s.projects,
          skills: data.skills || s.skills,
          cta: data.cta || s.cta,
          dirty: true,
          saving: false,
        });
        return true;
      }
      set({ saving: false });
      return false;
    } catch (err) {
      console.error("[importFromText]", err);
      set({ saving: false });
      return false;
    }
  },

  // ---------- Publish (F12) ----------
  publish: async () => {
    const s = get();
    set({ publishing: true });
    if (!s.id) {
      // Must save first
      const newId = await get().createPortfolio();
      if (!newId) {
        set({ publishing: false });
        return null;
      }
    }
    try {
      const currentId = get().id;
      const res = await fetch("/api/atlas/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: currentId }),
      });
      const data = await res.json();
      if (!res.ok) {
        set({ publishing: false });
        return null;
      }
      set({ publishing: false, publishedSlug: data.slug, dirty: false });
      await get().loadSavedPortfolios();
      return { url: data.url, alreadyPublished: data.alreadyPublished };
    } catch (err) {
      console.error("[publish]", err);
      set({ publishing: false });
      return null;
    }
  },

  // ---------- Persistence ----------
  createPortfolio: async () => {
    const s = get();
    set({ saving: true });
    try {
      const res = await fetch("/api/atlas/portfolios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: s.title, heroHeadline: s.heroHeadline, heroSubhead: s.heroSubhead,
          about: s.about, aboutLong: s.aboutLong, philosophy: s.philosophy, process: s.process,
          projects: s.projects, skills: s.skills, sections: s.sections, cta: s.cta,
          email: s.email, location: s.location, availability: s.availability,
          template: s.template, theme: s.theme, dark: s.dark, radius: s.radius,
          fontSize: s.fontSize, publishedSlug: s.publishedSlug, tone: s.tone, heroStyle: s.heroStyle,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.portfolio) {
        set({
          id: data.portfolio.id,
          saving: false,
          dirty: false,
        } as any);
        await get().loadSavedPortfolios();
        return data.portfolio.id as string;
      }
      set({ saving: false });
      return null;
    } catch (err) {
      console.error("[createPortfolio]", err);
      set({ saving: false });
      return null;
    }
  },

  savePortfolio: async () => {
    const s = get();
    if (!s.id) {
      const newId = await get().createPortfolio();
      return !!newId;
    }
    set({ saving: true });
    try {
      const res = await fetch(`/api/atlas/portfolios/${s.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: s.title, heroHeadline: s.heroHeadline, heroSubhead: s.heroSubhead,
          about: s.about, aboutLong: s.aboutLong, philosophy: s.philosophy, process: s.process,
          projects: s.projects, skills: s.skills, sections: s.sections, cta: s.cta,
          email: s.email, location: s.location, availability: s.availability,
          template: s.template, theme: s.theme, dark: s.dark, radius: s.radius,
          fontSize: s.fontSize, publishedSlug: s.publishedSlug, tone: s.tone, heroStyle: s.heroStyle,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      set({ saving: false, dirty: false });
      await get().loadSavedPortfolios();
      return true;
    } catch (err) {
      console.error("[savePortfolio]", err);
      set({ saving: false });
      return false;
    }
  },

  loadSavedPortfolios: async () => {
    try {
      const res = await fetch("/api/atlas/portfolios");
      if (!res.ok) return;
      const data = await res.json();
      set({ savedPortfolios: data.portfolios ?? [] });
    } catch (err) {
      // Silently fail — the dropdown just won't show saved portfolios
      console.error("[loadSavedPortfolios]", err);
    }
  },

  loadPortfolio: async (id) => {
    try {
      const res = await fetch(`/api/atlas/portfolios/${id}`);
      if (!res.ok) {
        console.error("[loadPortfolio] HTTP", res.status);
        return false;
      }
      const data = await res.json();
      if (data.portfolio) {
        const p = data.portfolio;
        set({
          id: p.id,
          title: p.title,
          heroHeadline: p.heroHeadline,
          heroSubhead: p.heroSubhead,
          about: p.about,
          aboutLong: p.aboutLong || "",
          philosophy: p.philosophy || "",
          process: p.process || "",
          projects: (p.projects || []).map((proj: PortfolioProject) => ({
            ...proj,
            slug: proj.slug || slugify(proj.name),
          })),
          skills: p.skills,
          sections: p.sections,
          cta: p.cta,
          email: p.email || "",
          location: p.location || "",
          availability: p.availability || "",
          template: p.template,
          theme: p.theme,
          dark: p.dark,
          radius: p.radius,
          fontSize: p.fontSize,
          publishedSlug: p.publishedSlug,
          tone: p.tone || "confident",
          heroStyle: p.heroStyle || "editorial",
          currentPage: "home",
          currentProjectSlug: null,
          dirty: false,
          saving: false,
        });
        return true;
      }
      return false;
    } catch (err) {
      console.error("[loadPortfolio]", err);
      return false;
    }
  },

  deletePortfolio: async (id) => {
    try {
      const res = await fetch(`/api/atlas/portfolios/${id}`, { method: "DELETE" });
      if (!res.ok) return;
      await get().loadSavedPortfolios();
      if (get().id === id) {
        get().newPortfolio();
      }
    } catch (err) {
      console.error("[deletePortfolio]", err);
    }
  },

  newPortfolio: () =>
    set({
      ...EMPTY_STATE,
      savedPortfolios: get().savedPortfolios,
    }),
}));
