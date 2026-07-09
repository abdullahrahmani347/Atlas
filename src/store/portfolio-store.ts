"use client";

import { create } from "zustand";
import type {
  Portfolio,
  PortfolioProject,
  TemplateId,
  ThemeId,
} from "@/lib/atlas/types";

interface PortfolioState {
  // Current working portfolio
  id: string | null;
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

  // UI state
  dirty: boolean;
  saving: boolean;
  savedPortfolios: Portfolio[];

  // Actions
  setField: <K extends keyof PortfolioState>(key: K, value: PortfolioState[K]) => void;
  setFromParsed: (data: Partial<PortfolioState>) => void;
  updateProject: (index: number, patch: Partial<PortfolioProject>) => void;
  addProject: () => void;
  removeProject: (index: number) => void;
  setProjectThumbnail: (index: number, dataUri: string) => void;
  addSkill: (skill: string) => void;
  removeSkill: (index: number) => void;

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
  projects: [] as PortfolioProject[],
  skills: [] as string[],
  cta: "",
  template: "editorial" as TemplateId,
  theme: "vermillion" as ThemeId,
  dark: true,
  radius: 8,
  fontSize: 16,
  dirty: false,
  saving: false,
};

export const usePortfolioStore = create<PortfolioState>((set, get) => ({
  ...EMPTY_STATE,
  savedPortfolios: [],

  setField: (key, value) => set({ [key]: value, dirty: true } as any),

  setFromParsed: (data) =>
    set({
      ...EMPTY_STATE,
      ...data,
      dirty: false,
      saving: false,
    } as any),

  updateProject: (index, patch) =>
    set((s) => {
      const projects = [...s.projects];
      projects[index] = { ...projects[index], ...patch };
      return { projects, dirty: true };
    }),

  addProject: () =>
    set((s) => ({
      projects: [
        ...s.projects,
        { name: "New project", role: "Your role", outcome: "", thumbnail: undefined },
      ],
      dirty: true,
    })),

  removeProject: (index) =>
    set((s) => ({
      projects: s.projects.filter((_, i) => i !== index),
      dirty: true,
    })),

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

  createPortfolio: async () => {
    const s = get();
    set({ saving: true });
    try {
      const res = await fetch("/api/atlas/portfolios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: s.title,
          heroHeadline: s.heroHeadline,
          heroSubhead: s.heroSubhead,
          about: s.about,
          projects: s.projects,
          skills: s.skills,
          cta: s.cta,
          template: s.template,
          theme: s.theme,
          dark: s.dark,
          radius: s.radius,
          fontSize: s.fontSize,
        }),
      });
      const data = await res.json();
      if (data.portfolio) {
        set({
          id: data.portfolio.id,
          saving: false,
          dirty: false,
          createdAt: data.portfolio.createdAt,
          updatedAt: data.portfolio.updatedAt,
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
          title: s.title,
          heroHeadline: s.heroHeadline,
          heroSubhead: s.heroSubhead,
          about: s.about,
          projects: s.projects,
          skills: s.skills,
          cta: s.cta,
          template: s.template,
          theme: s.theme,
          dark: s.dark,
          radius: s.radius,
          fontSize: s.fontSize,
        }),
      });
      const data = await res.json();
      set({
        saving: false,
        dirty: false,
        updatedAt: data.portfolio?.updatedAt,
      } as any);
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
      const data = await res.json();
      set({ savedPortfolios: data.portfolios ?? [] });
    } catch (err) {
      console.error("[loadSavedPortfolios]", err);
    }
  },

  loadPortfolio: async (id) => {
    try {
      const res = await fetch(`/api/atlas/portfolios/${id}`);
      const data = await res.json();
      if (data.portfolio) {
        const p = data.portfolio;
        get().setFromParsed({
          id: p.id,
          title: p.title,
          heroHeadline: p.heroHeadline,
          heroSubhead: p.heroSubhead,
          about: p.about,
          projects: p.projects,
          skills: p.skills,
          cta: p.cta,
          template: p.template,
          theme: p.theme,
          dark: p.dark,
          radius: p.radius,
          fontSize: p.fontSize,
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
      await fetch(`/api/atlas/portfolios/${id}`, { method: "DELETE" });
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
