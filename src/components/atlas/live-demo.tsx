"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
} from "lucide-react";
import { parsePortfolio, type PortfolioPreview } from "@/lib/atlas/parse-portfolio";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "./reveal";
import Magnetic from "./magnetic";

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
  { name: "Vermillion", primary: "#FF5C39", accent: "#F2EFE6" },
  { name: "Ink", primary: "#F2EFE6", accent: "#8A8794" },
  { name: "Indigo", primary: "#4A68FA", accent: "#F2EFE6" },
  { name: "Teal", primary: "#2DD4BF", accent: "#F2EFE6" },
  { name: "Rose", primary: "#E5484D", accent: "#F2EFE6" },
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
  const [portfolio, setPortfolio] = useState<PortfolioPreview | null>(null);
  const [generatingPreview, setGeneratingPreview] = useState(false);
  const [themeIdx, setThemeIdx] = useState(0);
  const [radius, setRadius] = useState(8);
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
          title: "Portfolio drafted",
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

  const previewBg = dark ? "#08070C" : "#F5F2EC";
  const previewFg = dark ? "#F2EFE6" : "#08070C";
  const previewMuted = dark ? "#8A8794" : "#525258";
  const previewBorder = dark ? "rgba(242, 239, 230, 0.08)" : "rgba(8, 7, 12, 0.10)";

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
                <span className="em-serif text-foreground/50">Watch it write.</span>
              </h2>
              <p className="mt-5 text-lead text-foreground/65 max-w-xl">
                Type what you do. Atlas drafts your portfolio copy live, then
                renders it into a preview on the right. Recolor, resize, reshape
                it in real time. This is the real product — not a screenshot.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-5 lg:gap-6 max-w-7xl mx-auto">
          {/* Chat panel */}
          <Reveal direction="left" className="order-2 lg:order-1">
            <div className="glass-strong rounded-2xl overflow-hidden flex flex-col h-[520px] sm:h-[600px] lg:h-[680px]">
              {/* Header */}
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

              {/* Messages */}
              <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4 overscroll-contain">
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] sm:max-w-[85%] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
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

              {/* Suggestions */}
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

              {/* Input */}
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
                    placeholder="Describe your work… (Shift+Enter for new line)"
                    className="resize-none pr-12 min-h-[52px] max-h-32 bg-transparent border-border text-sm focus-visible:ring-accent/30"
                    rows={2}
                  />
                  <Magnetic strength={0.5}>
                    <button
                      onClick={() => send(input)}
                      disabled={loading || !input.trim()}
                      data-cursor="send"
                      className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-accent flex items-center justify-center disabled:opacity-30 hover:opacity-90 active:scale-95 transition-all"
                      aria-label="Send message"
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
              {/* Controls */}
              <div className="glass-strong rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-3.5">
                  <Palette className="w-3.5 h-3.5 text-accent" />
                  <span className="label-mono text-foreground/70">Theme engine</span>
                  <span className="label-mono text-foreground/30 ml-auto">live</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {THEMES.map((t, i) => (
                    <button
                      key={t.name}
                      onClick={() => setThemeIdx(i)}
                      data-cursor="pick"
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-all border ${
                        i === themeIdx
                          ? "border-accent/40 bg-accent/[0.08]"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                      aria-pressed={i === themeIdx}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: t.primary }}
                      />
                      {t.name}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label-mono text-foreground/40 mb-2 flex items-center gap-1.5">
                      <Square className="w-3 h-3" /> Radius · {radius}px
                    </label>
                    <Slider value={[radius]} onValueChange={(v) => setRadius(v[0])} min={0} max={24} step={1} />
                  </div>
                  <div>
                    <label className="label-mono text-foreground/40 mb-2 flex items-center gap-1.5">
                      <Type className="w-3 h-3" /> Type · {fontSize}px
                    </label>
                    <Slider value={[fontSize]} onValueChange={(v) => setFontSize(v[0])} min={12} max={22} step={1} />
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-border bg-transparent hover:bg-foreground/[0.04] flex-1"
                    onClick={() => setDark((v) => !v)}
                  >
                    {dark ? <Sun className="w-3.5 h-3.5 mr-1.5" /> : <Moon className="w-3.5 h-3.5 mr-1.5" />}
                    {dark ? "Light" : "Dark"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-border bg-transparent hover:bg-foreground/[0.04] flex-1"
                    onClick={() => {
                      setThemeIdx(0);
                      setRadius(8);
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
                className="glass-strong rounded-2xl p-5 sm:p-6 flex-1 min-h-[420px] relative overflow-hidden transition-colors duration-300"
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
                  <span
                    className="label-mono"
                    style={{ color: theme.primary }}
                  >
                    {portfolio ? "live preview · v1" : "awaiting your input"}
                  </span>
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ background: "#E5484D66" }} />
                    <span className="w-2 h-2 rounded-full" style={{ background: "#FFB80066" }} />
                    <span className="w-2 h-2 rounded-full" style={{ background: "#2DD4BF66" }} />
                  </div>
                </div>

                {/* Hero */}
                <div className="mb-5">
                  <h3
                    className="font-serif leading-tight mb-2"
                    style={{ fontSize: fontSize * 1.7, color: previewFg, letterSpacing: "-0.025em" }}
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
                    background: dark ? "rgba(242, 239, 230, 0.02)" : "rgba(8, 7, 12, 0.02)",
                    border: `1px solid ${previewBorder}`,
                  }}
                >
                  <div className="label-mono mb-1.5" style={{ color: theme.primary }}>
                    About
                  </div>
                  <p style={{ fontSize: fontSize * 0.85, color: previewMuted, lineHeight: 1.55 }}>
                    {portfolio?.about}
                  </p>
                </div>

                {/* Projects */}
                <div className="mb-5">
                  <div className="label-mono mb-2" style={{ color: theme.accent }}>
                    Selected work
                  </div>
                  <div className="space-y-2">
                    {(portfolio?.projects ?? []).map((p, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-start gap-3 p-2.5"
                        style={{
                          borderRadius: Math.max(radius - 2, 0),
                          background: dark ? "rgba(242, 239, 230, 0.015)" : "rgba(8, 7, 12, 0.015)",
                          border: `1px solid ${previewBorder}`,
                        }}
                      >
                        <div
                          className="w-0.5 self-stretch rounded-full"
                          style={{ background: theme.primary }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-serif text-base truncate" style={{ color: previewFg }}>
                            {p.name}
                          </div>
                          <div className="text-[11px] truncate" style={{ color: previewMuted }}>
                            {p.role}{p.outcome ? ` · ${p.outcome}` : ""}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-5">
                  <div className="label-mono mb-2" style={{ color: theme.primary }}>
                    Skills
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(portfolio?.skills ?? []).map((s, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-[11px] font-mono"
                        style={{
                          borderRadius: Math.max(radius - 4, 0),
                          background: `${theme.primary}1a`,
                          color: previewFg,
                          border: `1px solid ${theme.primary}33`,
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium cursor-pointer hover:opacity-90 transition-opacity"
                  style={{
                    borderRadius: radius,
                    background: theme.primary,
                    color: theme.primary === "#F2EFE6" ? "#08070C" : "#F2EFE6",
                  }}
                >
                  {portfolio?.cta ?? "Get in touch"}
                  <span className="arrow-shift">→</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
