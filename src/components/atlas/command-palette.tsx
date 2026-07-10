"use client";

import { useState, useEffect, useRef } from "react";
import { Search, FileText, Sparkles, Download, Globe, Palette, Plus, X } from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";
import { TEMPLATES } from "@/lib/atlas/types";
import { useToast } from "@/hooks/use-toast";

interface Command {
  id: string;
  label: string;
  hint?: string;
  icon: React.ElementType;
  action: () => void;
  section: string;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const store = usePortfolioStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery("");
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const commands: Command[] = [
    {
      id: "rewrite-hero",
      label: "Rewrite hero headline",
      hint: "AI",
      icon: Sparkles,
      section: "Edit",
      action: () => {
        if (store.heroHeadline) {
          fetch("/api/atlas/rewrite", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: store.heroHeadline, tone: "rewrite", context: "hero headline" }),
          })
            .then((r) => r.json())
            .then((d) => {
              if (d.text) {
                store.setField("heroHeadline", d.text);
                toast({ title: "Headline rewritten" });
              }
            });
        }
        setOpen(false);
      },
    },
    {
      id: "rewrite-about",
      label: "Rewrite about section",
      hint: "AI",
      icon: Sparkles,
      section: "Edit",
      action: () => {
        if (store.about) {
          fetch("/api/atlas/rewrite", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: store.about, tone: "rewrite", context: "about section" }),
          })
            .then((r) => r.json())
            .then((d) => {
              if (d.text) {
                store.setField("about", d.text);
                toast({ title: "About rewritten" });
              }
            });
        }
        setOpen(false);
      },
    },
    {
      id: "add-project",
      label: "Add project",
      icon: Plus,
      section: "Edit",
      action: () => {
        store.addProject();
        toast({ title: "Project added" });
        setOpen(false);
      },
    },
    { id: "sep1", label: "", icon: X, section: "_sep", action: () => {} },
    {
      id: "template-editorial",
      label: "Switch to Editorial template",
      icon: Palette,
      section: "Template",
      action: () => { store.setField("template", "editorial"); setOpen(false); },
    },
    {
      id: "template-grid",
      label: "Switch to Grid template",
      icon: Palette,
      section: "Template",
      action: () => { store.setField("template", "grid"); setOpen(false); },
    },
    {
      id: "template-minimal",
      label: "Switch to Minimal template",
      icon: Palette,
      section: "Template",
      action: () => { store.setField("template", "minimal"); setOpen(false); },
    },
    {
      id: "template-brutalist",
      label: "Switch to Brutalist template",
      icon: Palette,
      section: "Template",
      action: () => { store.setField("template", "brutalist"); setOpen(false); },
    },
    { id: "sep2", label: "", icon: X, section: "_sep", action: () => {} },
    {
      id: "export",
      label: "Export portfolio as HTML",
      hint: "⌘E",
      icon: Download,
      section: "Actions",
      action: () => {
        document.querySelector<HTMLButtonElement>("[data-cursor='export']")?.click();
        setOpen(false);
      },
    },
    {
      id: "publish",
      label: "Publish portfolio",
      hint: "Go live",
      icon: Globe,
      section: "Actions",
      action: () => {
        document.querySelector<HTMLButtonElement>("[data-cursor='publish']")?.click();
        setOpen(false);
      },
    },
    {
      id: "save",
      label: "Save portfolio",
      icon: FileText,
      section: "Actions",
      action: async () => {
        await store.savePortfolio();
        toast({ title: "Saved" });
        setOpen(false);
      },
    },
  ];

  const filtered = commands.filter((c) =>
    c.section === "_sep" || c.label.toLowerCase().includes(query.toLowerCase())
  );

  const visible = filtered.filter((c, i) => c.section !== "_sep" || (i > 0 && filtered[i - 1].section !== "_sep" && filtered[i + 1]?.section !== "_sep"));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((s) => Math.min(s + 1, visible.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((s) => Math.max(s - 1, 0));
      }
      if (e.key === "Enter" && visible[selected]) {
        e.preventDefault();
        visible[selected].action();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, selected, visible]);

  if (!open) return null;

  let lastSection = "";

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center pt-[15vh] px-4 bg-background/80 backdrop-blur-md"
      onClick={() => setOpen(false)}
    >
      <div
        className="glass-strong rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Search className="w-4 h-4 text-foreground/40" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
            placeholder="Type a command…"
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-foreground/30"
          />
          <kbd className="label-mono text-foreground/30 text-[10px] px-1.5 py-0.5 rounded border border-border">ESC</kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto py-2">
          {visible.map((cmd, i) => {
            if (cmd.section === "_sep") {
              return <div key={cmd.id} className="h-px bg-border mx-3 my-1" />;
            }
            const showSection = cmd.section !== lastSection;
            lastSection = cmd.section;
            const Icon = cmd.icon;
            const isSelected = i === selected;
            return (
              <div key={cmd.id}>
                {showSection && (
                  <div className="label-mono text-foreground/30 px-4 pt-2 pb-1">{cmd.section}</div>
                )}
                <button
                  onClick={cmd.action}
                  onMouseEnter={() => setSelected(i)}
                  className={`w-full flex items-center gap-3 px-4 py-2 text-left transition-colors ${
                    isSelected ? "bg-accent/[0.08]" : "hover:bg-foreground/[0.03]"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-accent" : "text-foreground/40"}`} />
                  <span className="text-sm text-foreground/80 flex-1">{cmd.label}</span>
                  {cmd.hint && (
                    <span className="label-mono text-foreground/30 text-[10px]">{cmd.hint}</span>
                  )}
                </button>
              </div>
            );
          })}
          {visible.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-foreground/40">No commands found</div>
          )}
        </div>
      </div>
    </div>
  );
}
