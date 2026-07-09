"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import {
  Send,
  Sparkles,
  Loader2,
  Palette,
  Sun,
  Moon,
  Type,
  Square,
  RotateCcw,
} from "lucide-react";
import { parsePortfolio, type PortfolioPreview } from "@/lib/atlas/parse-portfolio";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "./reveal";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "I'm a senior product designer. 8 years. Shipped a redesign that lifted activation 34%.",
  "Full-stack engineer. Built a fintech app from zero to 200k users.",
  "Brand designer moving into motion. Worked with Nike and Adidas.",
];

const THEMES = [
  { name: "Violet", primary: "#7C3AED", accent: "#06B6D4" },
  { name: "Sunset", primary: "#EC4899", accent: "#F59E0B" },
  { name: "Forest", primary: "#10B981", accent: "#06B6D4" },
  { name: "Ember", primary: "#F59E0B", accent: "#EC4899" },
  { name: "Mono", primary: "#e5e7eb", accent: "#9ca3af" },
];

export default function LiveDemo() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi — I'm Atlas. Tell me about your work in one or two sentences: your role, your strongest project, and what you want next. I'll draft your portfolio content right here, live.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [portfolio, setPortfolio] = useState<PortfolioPreview | null>(null);
  const [generatingPreview, setGeneratingPreview] = useState(false);
  const [themeIdx, setThemeIdx] = useState(0);
  const [radius, setRadius] = useState(16);
  const [fontSize, setFontSize] = useState(16);
  const [dark, setDark] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const theme = THEMES[themeIdx];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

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
          body: JSON.stringify({ messages: next }),
        });
        const data = await res.json();
        const reply: string = data.reply ?? "Sorry — I couldn't generate that. Try again.";
        setMessages((m) => [...m, { role: "assistant", content: reply }]);
        const parsed = parsePortfolio(reply);
        setPortfolio(parsed);
        toast({
          title: "Portfolio preview updated",
          description:
            parsed.heroHeadline.slice(0, 60) +
            (parsed.heroHeadline.length > 60 ? "…" : ""),
        });
      } catch (err) {
        setMessages((m) => [
          ...m,
          {
            role: "assistant",
            content:
              "Atlas hit a snag reaching the model. Tell me about your work anyway — I'll draft your portfolio copy as soon as the connection clears.",
          },
        ]);
      } finally {
        setLoading(false);
        setGeneratingPreview(false);
      }
    },
    [loading, messages, toast]
  );

  const previewBg = dark ? "#0a0a1f" : "#fafafa";
  const previewFg = dark ? "#f5f5fa" : "#0a0a1f";
  const previewMuted = dark ? "#a3a3c2" : "#52525b";
  const previewBorder = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";

  return (
    <section id="demo" className="relative py-[var(--space-section)]">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-atlas-violet/10 blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <Reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-atlas-cyan opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-atlas-cyan" />
            </span>
            <span className="text-xs font-medium text-foreground/80 tracking-wide">
              Live · No signup
            </span>
          </div>
          <h2 className="text-h2">
            Try Atlas right now.{" "}
            <span className="text-gradient-violet">Watch it write.</span>
          </h2>
          <p className="mt-5 text-lead text-foreground/65">
            Type what you do. Atlas drafts your portfolio copy live, then
            renders it into a preview on the right. Recolor, resize, and reshape
            it in real time. This is the real product, not a screenshot.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-5 sm:gap-6 max-w-7xl mx-auto">
          {/* Chat panel */}
          <Reveal direction="left" className="order-2 lg:order-1">
            <div className="glass-strong rounded-3xl overflow-hidden flex flex-col h-[520px] sm:h-[600px] lg:h-[640px]">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-atlas-violet to-atlas-cyan flex items-center justify-center"
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-atlas-cyan border-2 border-background" />
                  </motion.div>
                  <div>
                    <div className="text-sm font-semibold">Atlas co-pilot</div>
                    <div className="text-[11px] text-foreground/50">
                      {loading ? "Drafting your portfolio…" : "Online · GPT-class model"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-atlas-cyan animate-pulse" />
                </div>
              </div>

              {/* Messages */}
              <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 overscroll-contain">
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] sm:max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "bg-gradient-to-br from-atlas-violet to-atlas-violet/80 text-white rounded-br-md"
                          : "glass text-foreground/90 rounded-bl-md"
                      }`}
                    >
                      {m.content}
                    </div>
                  </motion.div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="glass px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-atlas-cyan" />
                      <span className="text-xs text-foreground/60">Composing copy…</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Suggestions */}
              {messages.length <= 1 && (
                <div className="px-4 pb-2 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => send(s)}
                      className="text-[11px] px-3 py-1.5 rounded-full glass hover:bg-white/10 text-foreground/70 transition-colors text-left max-w-full"
                    >
                      {s.slice(0, 48)}…
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="p-3 sm:p-4 border-t border-white/10">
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
                    placeholder="Describe your work… (Shift+Enter for new line)"
                    className="resize-none pr-12 min-h-[52px] max-h-32 bg-white/5 border-white/10 text-sm focus-visible:ring-atlas-cyan/40"
                    rows={2}
                  />
                  <button
                    onClick={() => send(input)}
                    disabled={loading || !input.trim()}
                    className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-gradient-to-br from-atlas-violet to-atlas-cyan flex items-center justify-center disabled:opacity-40 hover:opacity-90 hover:scale-105 active:scale-95 transition-all"
                    aria-label="Send message"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 text-white animate-spin" />
                    ) : (
                      <Send className="w-4 h-4 text-white" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Preview + controls */}
          <Reveal direction="right" className="order-1 lg:order-2">
            <div className="flex flex-col gap-4">
              {/* Controls */}
              <div className="glass-strong rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-3.5">
                  <Palette className="w-4 h-4 text-atlas-violet" />
                  <span className="text-sm font-semibold">Theme engine — live</span>
                  <span className="ml-auto text-[10px] uppercase tracking-[0.18em] text-foreground/40">
                    Recolors instantly
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {THEMES.map((t, i) => (
                    <button
                      key={t.name}
                      onClick={() => setThemeIdx(i)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs transition-all ${
                        i === themeIdx
                          ? "ring-1 ring-white/30 scale-105"
                          : "opacity-60 hover:opacity-100"
                      }`}
                      style={{ background: `${t.primary}22` }}
                      aria-pressed={i === themeIdx}
                    >
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{
                          background: `linear-gradient(135deg, ${t.primary}, ${t.accent})`,
                        }}
                      />
                      {t.name}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.15em] text-foreground/50 mb-2 flex items-center gap-1.5">
                      <Square className="w-3 h-3" /> Radius · {radius}px
                    </label>
                    <Slider
                      value={[radius]}
                      onValueChange={(v) => setRadius(v[0])}
                      min={0}
                      max={28}
                      step={1}
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.15em] text-foreground/50 mb-2 flex items-center gap-1.5">
                      <Type className="w-3 h-3" /> Type · {fontSize}px
                    </label>
                    <Slider
                      value={[fontSize]}
                      onValueChange={(v) => setFontSize(v[0])}
                      min={12}
                      max={22}
                      step={1}
                    />
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button
                    size="sm"
                    variant="outline"
                    className="glass border-white/10 flex-1 hover:bg-white/5"
                    onClick={() => setDark((v) => !v)}
                  >
                    {dark ? (
                      <Sun className="w-3.5 h-3.5 mr-1.5" />
                    ) : (
                      <Moon className="w-3.5 h-3.5 mr-1.5" />
                    )}
                    {dark ? "Light" : "Dark"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="glass border-white/10 flex-1 hover:bg-white/5"
                    onClick={() => {
                      setThemeIdx(0);
                      setRadius(16);
                      setFontSize(16);
                      setDark(true);
                    }}
                  >
                    <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
                    Reset
                  </Button>
                </div>
              </div>

              {/* Live portfolio preview */}
              <div
                className="glass-strong rounded-2xl p-5 flex-1 min-h-[420px] relative overflow-hidden transition-colors duration-300"
                style={{ background: previewBg, color: previewFg }}
              >
                {/* Generating shimmer */}
                <AnimatePresence>
                  {generatingPreview && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-10 pointer-events-none"
                    >
                      <div className="absolute top-3 left-3 right-3 h-1 rounded-full overflow-hidden bg-white/5">
                        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-atlas-cyan to-transparent animate-marquee" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between mb-4">
                  <div
                    className="text-[11px] font-mono px-2 py-1 rounded-md"
                    style={{ background: `${theme.primary}22`, color: theme.primary }}
                  >
                    {portfolio ? "live preview · portfolio v1" : "awaiting your input"}
                  </div>
                  <div className="flex gap-1">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#ef444488" }} />
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#f59e0b88" }} />
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#10b98188" }} />
                  </div>
                </div>

                {/* Hero */}
                <div className="mb-5">
                  <h3
                    className="font-display font-bold leading-tight mb-2"
                    style={{ fontSize: fontSize * 1.6, color: previewFg, letterSpacing: "-0.025em" }}
                  >
                    {portfolio?.heroHeadline ?? "Design-led engineer shipping work that ships."}
                  </h3>
                  <p style={{ fontSize: fontSize * 0.9, color: previewMuted, lineHeight: 1.5 }}>
                    {portfolio?.heroSubhead ?? "Atlas drafts this when you describe your work."}
                  </p>
                </div>

                {/* About */}
                <div
                  className="mb-5 p-3"
                  style={{
                    borderRadius: radius,
                    background: dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
                    border: `1px solid ${previewBorder}`,
                  }}
                >
                  <div
                    className="text-[10px] uppercase tracking-[0.18em] mb-1.5 font-semibold"
                    style={{ color: theme.primary }}
                  >
                    About
                  </div>
                  <p style={{ fontSize: fontSize * 0.85, color: previewMuted, lineHeight: 1.55 }}>
                    {portfolio?.about}
                  </p>
                </div>

                {/* Projects */}
                <div className="mb-5">
                  <div
                    className="text-[10px] uppercase tracking-[0.18em] mb-2 font-semibold"
                    style={{ color: theme.accent }}
                  >
                    Selected work
                  </div>
                  <div className="space-y-2">
                    {(portfolio?.projects ?? []).map((p, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08, duration: 0.4 }}
                        className="flex items-start gap-3 p-2.5"
                        style={{
                          borderRadius: Math.max(radius - 4, 0),
                          background: dark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)",
                          border: `1px solid ${previewBorder}`,
                        }}
                      >
                        <div
                          className="w-1 self-stretch rounded-full"
                          style={{ background: i % 2 === 0 ? theme.primary : theme.accent }}
                        />
                        <div className="flex-1 min-w-0">
                          <div
                            className="font-semibold truncate"
                            style={{ fontSize: fontSize * 0.85, color: previewFg }}
                          >
                            {p.name}
                          </div>
                          <div
                            className="text-[11px] truncate"
                            style={{ color: previewMuted }}
                          >
                            {p.role}
                            {p.outcome ? ` · ${p.outcome}` : ""}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-5">
                  <div
                    className="text-[10px] uppercase tracking-[0.18em] mb-2 font-semibold"
                    style={{ color: theme.primary }}
                  >
                    Skills
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(portfolio?.skills ?? []).map((s, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-[11px]"
                        style={{
                          borderRadius: Math.max(radius - 8, 0),
                          background: `${i % 2 === 0 ? theme.primary : theme.accent}22`,
                          color: previewFg,
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold cursor-pointer hover:opacity-90 transition-opacity"
                  style={{
                    borderRadius: radius,
                    background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                    color: dark ? "#fff" : "#0a0a1f",
                  }}
                >
                  {portfolio?.cta ?? "Get in touch"}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
