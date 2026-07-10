"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "./motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import {
  Send,
  Loader2,
  Palette,
  Sun,
  Moon,
  Type,
  Square,
  RotateCcw,
  Save,
  Plus,
  X,
  Sparkles,
  Wand2,
  FileText,
} from "lucide-react";
import { parsePortfolio } from "@/lib/atlas/parse-portfolio";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "./reveal";
import Magnetic from "./magnetic";
import EditableText from "./editable-text";
import ProjectThumbnail from "./project-thumbnail";
import ExportButton from "./export-button";
import PublishButton from "./publish-button";
import GuidedOnboarding from "./guided-onboarding";
import SectionManager from "./section-manager";
import AnalyticsPill from "./analytics-pill";
import OgImageGenerator from "./og-image-generator";
import VersionHistory from "./version-history";
import CommandPalette from "./command-palette";
import SkillSuggestions from "./skill-suggestions";
import { usePortfolioStore } from "@/store/portfolio-store";
import { THEMES, TEMPLATES, TONES, type TemplateId, type ThemeId, type ToneId } from "@/lib/atlas/types";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "I'm a senior product designer. 8 years. Shipped a redesign that lifted activation 34%.",
  "Full-stack engineer. Built a fintech app from zero to 200k users.",
  "Brand designer moving into motion. Worked with Nike and Adidas.",
];

export default function LiveDemo() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi — I'm Atlas. Tell me what you do in a sentence or two. Your role, your strongest project, what you want next. I'll draft your portfolio content right here, live.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [generatingPreview, setGeneratingPreview] = useState(false);
  const [newSkill, setNewSkill] = useState("");
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState<"role" | "import">("role");
  const scrollRef = useRef<HTMLDivElement>(null);
  const creatingRef = useRef(false);
  const { toast } = useToast();

  const {
    heroHeadline,
    heroSubhead,
    about,
    projects,
    skills,
    cta,
    sections,
    template,
    theme: themeId,
    tone,
    dark,
    radius,
    fontSize,
    dirty,
    saving,
    id,
    setField,
    setFromParsed,
    updateProject,
    addProject,
    removeProject,
    setProjectThumbnail,
    addSkill,
    removeSkill,
    savePortfolio,
    createPortfolio,
  } = usePortfolioStore();

  const theme = THEMES[themeId];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  // Debounced autosave
  useEffect(() => {
    if (!dirty) return;
    const t = setTimeout(() => {
      if (id) {
        savePortfolio();
      } else if ((heroHeadline || about || projects.length) && !creatingRef.current) {
        creatingRef.current = true;
        createPortfolio().finally(() => {
          creatingRef.current = false;
        });
      }
    }, 2500);
    return () => clearTimeout(t);
  }, [dirty, heroHeadline, heroSubhead, about, projects, skills, cta, sections, template, themeId, dark, radius, fontSize, id, savePortfolio, createPortfolio]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;
      const next: Msg[] = [...messages, { role: "user", content: trimmed }];
      setMessages(next);
      setInput("");
      setLoading(true);
      setGeneratingPreview(true);
      try {
        const res = await fetch("/api/atlas/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: next, tone }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const reply: string = data.reply ?? "Sorry — I couldn't generate that. Try again.";
        setMessages((m) => [...m, { role: "assistant", content: reply }]);
        const parsed = parsePortfolio(reply);
        // Only update content fields — preserve id, sections, template, theme, etc.
        setFromParsed({
          heroHeadline: parsed.heroHeadline,
          heroSubhead: parsed.heroSubhead,
          about: parsed.about,
          projects: parsed.projects,
          skills: parsed.skills,
          cta: parsed.cta,
        });
        toast({
          title: "Portfolio drafted",
          description: parsed.heroHeadline.slice(0, 60) + (parsed.heroHeadline.length > 60 ? "…" : ""),
        });
      } catch (err) {
        setMessages((m) => [
          ...m,
          {
            role: "assistant",
            content: "Atlas hit a snag reaching the model. Try again in a moment.",
          },
        ]);
      } finally {
        setLoading(false);
        setGeneratingPreview(false);
      }
    },
    [loading, messages, toast, setFromParsed, tone]
  );

  const handleSave = async () => {
    try {
      if (id) {
        const ok = await savePortfolio();
        toast({
          title: ok ? "Saved" : "Save failed",
          description: ok ? undefined : "The server may be restarting. Try again.",
          variant: ok ? "default" : "destructive",
        });
      } else {
        const newId = await createPortfolio();
        toast({
          title: newId ? "Saved" : "Save failed",
          description: newId ? undefined : "The server may be restarting. Try again.",
          variant: newId ? "default" : "destructive",
        });
      }
    } catch {
      toast({
        title: "Save failed",
        description: "Network error. Try again in a moment.",
        variant: "destructive",
      });
    }
  };

  const handleAddSkill = () => {
    const s = newSkill.trim();
    if (s) {
      addSkill(s);
      setNewSkill("");
    }
  };

  const previewBg = dark ? "#08070C" : "#F5F2EC";
  const previewFg = dark ? "#F2EFE6" : "#08070C";
  const previewMuted = dark ? "#8A8794" : "#525258";
  const previewBorder = dark ? "rgba(242, 239, 230, 0.08)" : "rgba(8, 7, 12, 0.10)";
  const titleFont = template === "brutalist" ? "var(--font-mono)" : "var(--font-serif)";
  const bodyFont = template === "brutalist" ? "var(--font-mono)" : "var(--font-sans)";

  return (
    <section id="demo" className="relative py-[var(--space-section)] border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section header */}
        <div className="grid lg:grid-cols-12 gap-6 mb-12 sm:mb-14">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="label-mono text-accent">03 / Live</span>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <h2 className="text-h2 max-w-2xl">
                Try Atlas right now.{" "}
                <span className="em-serif text-foreground/50">Watch it write. Then edit it.</span>
              </h2>
              <p className="mt-5 text-lead text-foreground/65 max-w-xl">
                Type what you do. Atlas drafts your portfolio. Then edit anything inline —
                hover any line for AI rewrite controls. Switch templates. Generate thumbnails.
                Add sections. Export as HTML. Publish to a live URL. This is the real product.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    setOnboardingStep("role");
                    setShowOnboarding(true);
                  }}
                  data-cursor="start"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-xs text-accent hover:bg-accent/20 transition-colors"
                >
                  <Wand2 className="w-3 h-3" />
                  Guided start (3 questions)
                </button>
                <button
                  onClick={() => {
                    setOnboardingStep("import");
                    setShowOnboarding(true);
                  }}
                  data-cursor="import"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-xs text-foreground/60 hover:text-foreground hover:border-foreground/30 transition-colors"
                >
                  <FileText className="w-3 h-3" />
                  Paste LinkedIn / resume
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-5 lg:gap-6 max-w-7xl mx-auto">
          {/* Chat panel */}
          <Reveal direction="left" className="order-2 lg:order-1">
            <div className="glass-strong rounded-2xl overflow-hidden flex flex-col h-[520px] sm:h-[600px] lg:h-[680px]">
              <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <div>
                    <div className="font-serif text-lg leading-tight">Atlas</div>
                    <div className="label-mono text-foreground/40">
                      {loading ? "drafting…" : "online"}
                    </div>
                  </div>
                </div>
                <span className="label-mono text-foreground/40">no signup</span>
              </div>

              <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4 overscroll-contain">
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "bg-foreground text-background rounded-2xl rounded-br-md"
                          : "text-foreground/85 rounded-2xl rounded-bl-md border border-border"
                      }`}
                    >
                      {m.content}
                    </div>
                  </motion.div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="px-4 py-3 rounded-2xl rounded-bl-md border border-border flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-accent" />
                      <span className="label-mono text-foreground/50">composing</span>
                    </div>
                  </div>
                )}
              </div>

              {messages.length <= 1 && (
                <div className="px-5 pb-2 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => send(s)}
                      data-cursor="try"
                      className="text-[11px] px-3 py-1.5 rounded-full border border-border hover:border-accent/40 hover:bg-accent/[0.06] text-foreground/60 hover:text-foreground transition-colors text-left max-w-full"
                    >
                      {s.slice(0, 48)}…
                    </button>
                  ))}
                </div>
              )}

              <div className="p-4 border-t border-border">
                <div className="relative">
                  <Textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        send(input);
                      }
                    }}
                    placeholder="Describe your work…"
                    className="resize-none pr-12 min-h-[52px] max-h-32 bg-transparent border-border text-sm focus-visible:ring-accent/30"
                    rows={2}
                  />
                  <Magnetic strength={0.5}>
                    <button
                      onClick={() => send(input)}
                      disabled={loading || !input.trim()}
                      data-cursor="send"
                      className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-accent flex items-center justify-center disabled:opacity-30 hover:opacity-90 active:scale-95 transition-all"
                      aria-label="Send"
                    >
                      {loading ? (
                        <Loader2 className="w-3.5 h-3.5 text-background animate-spin" />
                      ) : (
                        <Send className="w-3.5 h-3.5 text-background" />
                      )}
                    </button>
                  </Magnetic>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Preview + controls */}
          <Reveal direction="right" className="order-1 lg:order-2">
            <div className="flex flex-col gap-4">
              {/* Controls — templates + themes + save + export */}
              <div className="glass-strong rounded-2xl p-4 sm:p-5">
                {/* Tone presets */}
                <div className="mb-4">
                  <div className="label-mono text-foreground/40 mb-2">Tone</div>
                  <div className="flex flex-wrap gap-1.5">
                    {TONES.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setField("tone", t.id as ToneId)}
                        title={t.description}
                        className={`px-2.5 py-1 rounded-full text-xs transition-all border ${
                          t.id === tone
                            ? "border-accent/40 bg-accent/[0.08] text-foreground"
                            : "border-transparent text-foreground/50 hover:text-foreground hover:bg-foreground/[0.04]"
                        }`}
                      >
                        {t.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Templates */}
                <div className="mb-4">
                  <div className="label-mono text-foreground/40 mb-2">Template</div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {TEMPLATES.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setField("template", t.id as TemplateId)}
                        data-cursor="pick"
                        className={`px-2 py-1.5 rounded-lg text-xs transition-all border ${
                          t.id === template
                            ? "border-accent/40 bg-accent/[0.08] text-foreground"
                            : "border-transparent text-foreground/50 hover:text-foreground hover:bg-foreground/[0.04]"
                        }`}
                        title={t.description}
                      >
                        {t.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Themes */}
                <div className="mb-4">
                  <div className="label-mono text-foreground/40 mb-2 flex items-center gap-1.5">
                    <Palette className="w-3 h-3" /> Theme
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(Object.keys(THEMES) as ThemeId[]).map((tid) => (
                      <button
                        key={tid}
                        onClick={() => setField("theme", tid)}
                        data-cursor="pick"
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-all border ${
                          tid === themeId
                            ? "border-accent/40 bg-accent/[0.08]"
                            : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ background: THEMES[tid].primary }}
                        />
                        {THEMES[tid].name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="label-mono text-foreground/40 mb-2 flex items-center gap-1.5">
                      <Square className="w-3 h-3" /> {radius}px
                    </label>
                    <Slider value={[radius]} onValueChange={(v) => setField("radius", v[0])} min={0} max={24} step={1} />
                  </div>
                  <div>
                    <label className="label-mono text-foreground/40 mb-2 flex items-center gap-1.5">
                      <Type className="w-3 h-3" /> {fontSize}px
                    </label>
                    <Slider value={[fontSize]} onValueChange={(v) => setField("fontSize", v[0])} min={12} max={22} step={1} />
                  </div>
                </div>

                {/* Actions: Save, Export, Publish, OG, History, Light/Dark, Reset */}
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    onClick={handleSave}
                    disabled={saving}
                    data-cursor="save"
                    className="bg-foreground text-background hover:bg-accent text-xs h-8"
                  >
                    {saving ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : <Save className="w-3 h-3 mr-1" />}
                    {saving ? "Saving" : dirty ? "Save" : "Saved"}
                  </Button>
                  <ExportButton />
                  <PublishButton />
                  <OgImageGenerator />
                  <VersionHistory />
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-border bg-transparent hover:bg-foreground/[0.04] text-xs h-8"
                    onClick={() => setField("dark", !dark)}
                  >
                    {dark ? <Sun className="w-3 h-3 mr-1" /> : <Moon className="w-3 h-3 mr-1" />}
                    {dark ? "Light" : "Dark"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-border bg-transparent hover:bg-foreground/[0.04] text-xs h-8 ml-auto"
                    onClick={() => {
                      setField("template", "editorial");
                      setField("theme", "vermillion");
                      setField("radius", 8);
                      setField("fontSize", 16);
                      setField("dark", true);
                    }}
                  >
                    <RotateCcw className="w-3 h-3 mr-1" />
                    Reset
                  </Button>
                </div>
                {dirty && !saving && (
                  <div className="label-mono text-foreground/30 mt-2">unsaved changes · autosaves in 2s</div>
                )}
              </div>

              {/* Live portfolio preview — EDITABLE */}
              <div
                className="glass-strong rounded-2xl p-5 sm:p-6 flex-1 min-h-[500px] relative overflow-hidden transition-colors duration-300"
                style={{ background: previewBg, color: previewFg }}
              >
                <AnimatePresence>
                  {generatingPreview && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute top-3 left-5 right-5 z-10 pointer-events-none"
                    >
                      <div className="h-px bg-foreground/10 overflow-hidden">
                        <div className="h-full w-1/3 bg-accent animate-marquee" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <span className="label-mono" style={{ color: theme.primary }}>
                      {heroHeadline ? `live · ${template}` : "awaiting your input"}
                    </span>
                    <AnalyticsPill />
                  </div>
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ background: "#E5484D66" }} />
                    <span className="w-2 h-2 rounded-full" style={{ background: "#FFB80066" }} />
                    <span className="w-2 h-2 rounded-full" style={{ background: "#2DD4BF66" }} />
                  </div>
                </div>

                {/* Hero — editable */}
                <div className="mb-5">
                  <EditableText
                    as="h3"
                    value={heroHeadline}
                    onChange={(v) => setField("heroHeadline", v)}
                    context="hero headline"
                    placeholder="Your headline appears here…"
                    multiline
                    className="font-serif leading-tight mb-2"
                    style={{
                      fontSize: fontSize * 1.7,
                      color: previewFg,
                      letterSpacing: "-0.025em",
                      fontFamily: titleFont,
                      textTransform: template === "brutalist" ? "uppercase" : "none",
                      fontWeight: template === "brutalist" ? 500 : 400,
                    }}
                  />
                  <EditableText
                    as="p"
                    value={heroSubhead}
                    onChange={(v) => setField("heroSubhead", v)}
                    context="hero subhead"
                    placeholder="Supporting line…"
                    multiline
                    style={{
                      fontSize: fontSize * 0.9,
                      color: previewMuted,
                      lineHeight: 1.5,
                      fontFamily: bodyFont,
                    }}
                  />
                </div>

                {/* About — editable */}
                <div
                  className="mb-5 p-3"
                  style={{
                    borderRadius: radius,
                    background: dark ? "rgba(242, 239, 230, 0.02)" : "rgba(8, 7, 12, 0.02)",
                    border: `1px solid ${previewBorder}`,
                  }}
                >
                  <div className="label-mono mb-1.5" style={{ color: theme.primary }}>
                    About
                  </div>
                  <EditableText
                    as="p"
                    value={about}
                    onChange={(v) => setField("about", v)}
                    context="about section"
                    placeholder="Tell visitors who you are…"
                    multiline
                    style={{
                      fontSize: fontSize * 0.85,
                      color: previewMuted,
                      lineHeight: 1.55,
                      fontFamily: bodyFont,
                    }}
                  />
                </div>

                {/* Projects — editable + thumbnails + add/remove */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <div className="label-mono" style={{ color: theme.accent }}>
                      Selected work
                    </div>
                    <button
                      onClick={addProject}
                      data-cursor="add"
                      className="flex items-center gap-1 label-mono text-foreground/40 hover:text-accent transition-colors"
                    >
                      <Plus className="w-3 h-3" /> Add
                    </button>
                  </div>
                  <div
                    className={
                      template === "grid"
                        ? "grid grid-cols-2 gap-2"
                        : "space-y-2"
                    }
                  >
                    {projects.map((p, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="group/proj relative p-2.5"
                        style={{
                          borderRadius: Math.max(radius - 2, 0),
                          background: dark ? "rgba(242, 239, 230, 0.015)" : "rgba(8, 7, 12, 0.015)",
                          border: `1px solid ${previewBorder}`,
                        }}
                      >
                        {/* Remove button */}
                        <button
                          onClick={() => removeProject(i)}
                          data-cursor="remove"
                          className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-destructive/80 text-background flex items-center justify-center opacity-0 group-hover/proj:opacity-100 transition-opacity z-10"
                          aria-label="Remove project"
                        >
                          <X className="w-3 h-3" />
                        </button>

                        {/* Thumbnail */}
                        {template !== "minimal" && template !== "brutalist" && (
                          <div className="mb-2">
                            <ProjectThumbnail
                              project={p}
                              onGenerate={(uri) => setProjectThumbnail(i, uri)}
                              radius={Math.max(radius - 2, 0)}
                              template={template}
                            />
                          </div>
                        )}

                        <div className="flex items-start gap-2">
                          <div
                            className="w-0.5 self-stretch rounded-full flex-shrink-0"
                            style={{ background: theme.primary }}
                          />
                          <div className="flex-1 min-w-0">
                            <EditableText
                              as="div"
                              value={p.name}
                              onChange={(v) => updateProject(i, { name: v })}
                              context="project name"
                              placeholder="Project name"
                              noAi
                              className="font-serif text-base truncate"
                              style={{
                                color: previewFg,
                                fontFamily: titleFont,
                                textTransform: template === "brutalist" ? "uppercase" : "none",
                              }}
                            />
                            <EditableText
                              as="div"
                              value={p.role}
                              onChange={(v) => updateProject(i, { role: v })}
                              context="project role"
                              placeholder="Your role"
                              noAi
                              className="text-[11px] mt-0.5"
                              style={{ color: previewMuted, fontFamily: bodyFont }}
                            />
                            <EditableText
                              as="div"
                              value={p.outcome}
                              onChange={(v) => updateProject(i, { outcome: v })}
                              context="project outcome"
                              placeholder="Outcome (e.g. +34% activation)"
                              multiline
                              className="text-[11px] mt-1"
                              style={{ color: previewMuted, fontFamily: bodyFont }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                    {projects.length === 0 && (
                      <div className="text-center py-6 label-mono text-foreground/30">
                        No projects yet. Click "Add" or describe your work in the chat.
                      </div>
                    )}
                  </div>
                </div>

                {/* Skills — editable */}
                <div className="mb-5">
                  <div className="label-mono mb-2" style={{ color: theme.primary }}>
                    Skills
                  </div>
                  <div className="flex flex-wrap gap-1.5 items-center">
                    {skills.map((s, i) => (
                      <span
                        key={i}
                        className="group/skill relative px-2 py-0.5 text-[11px]"
                        style={{
                          borderRadius: Math.max(radius - 4, 0),
                          background: `${theme.primary}1a`,
                          color: previewFg,
                          border: `1px solid ${theme.primary}33`,
                          fontFamily: bodyFont,
                        }}
                      >
                        {s}
                        <button
                          onClick={() => removeSkill(i)}
                          className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-destructive text-background flex items-center justify-center opacity-0 group-hover/skill:opacity-100 transition-opacity"
                          aria-label="Remove skill"
                        >
                          <X className="w-2 h-2" />
                        </button>
                      </span>
                    ))}
                    <div className="flex items-center gap-1">
                      <input
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddSkill();
                          }
                        }}
                        placeholder="+ add"
                        className="bg-transparent text-[11px] outline-none w-16 placeholder:text-foreground/30"
                        style={{ color: previewFg, fontFamily: bodyFont }}
                      />
                    </div>
                  </div>
                </div>

                {/* AI skill suggestions */}
                <SkillSuggestions />

                {/* Custom sections (F10) */}
                <SectionManager
                  dark={dark}
                  previewFg={previewFg}
                  previewMuted={previewMuted}
                  previewBorder={previewBorder}
                  theme={theme}
                  radius={radius}
                  titleFont={titleFont}
                  bodyFont={bodyFont}
                />

                {/* CTA — editable */}
                <EditableText
                  as="div"
                  value={cta}
                  onChange={(v) => setField("cta", v)}
                  context="call to action"
                  placeholder="Your call to action…"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium cursor-pointer hover:opacity-90 transition-opacity"
                  style={{
                    borderRadius: radius,
                    background: theme.primary,
                    color: theme.primary === "#F2EFE6" ? "#08070C" : "#F2EFE6",
                    fontFamily: bodyFont,
                  }}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Guided onboarding modal (F7) */}
      <AnimatePresence>
        {showOnboarding && (
          <GuidedOnboarding
            initialStep={onboardingStep}
            onComplete={(prompt) => {
              setShowOnboarding(false);
              send(prompt);
            }}
            onClose={() => setShowOnboarding(false)}
          />
        )}
      </AnimatePresence>

      {/* Command palette (F20) */}
      <CommandPalette />
    </section>
  );
}
