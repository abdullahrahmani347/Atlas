"use client";

import { useState, useEffect } from "react";
import { Sparkles, Plus, X } from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";

export default function SkillSuggestions() {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { projects, skills, addSkill } = usePortfolioStore();

  // Fetch suggestions when projects change
  useEffect(() => {
    if (projects.length === 0 || dismissed) return;
    const latestProject = projects[projects.length - 1];
    const projectText = `${latestProject.name} ${latestProject.role} ${latestProject.outcome}`.trim();
    if (projectText.length < 10) return;

    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/atlas/suggest-skills", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: projectText }),
        });
        if (!res.ok) return;
        const data = await res.json();
        // Filter out skills already added
        const newSkills = (data.skills || []).filter((s: string) => !skills.includes(s));
        setSuggestions(newSkills);
      } catch {
        // Silent fail
      } finally {
        setLoading(false);
      }
    }, 1500);
    return () => clearTimeout(t);
  }, [projects, skills, dismissed]);

  if (dismissed || suggestions.length === 0 || loading) return null;

  return (
    <div className="flex items-center gap-1.5 flex-wrap mt-2">
      <span className="label-mono text-foreground/30 flex items-center gap-1 text-[10px]">
        <Sparkles className="w-2.5 h-2.5 text-accent" />
        suggested:
      </span>
      {suggestions.map((skill) => (
        <button
          key={skill}
          onClick={() => {
            addSkill(skill);
            setSuggestions((s) => s.filter((x) => x !== skill));
          }}
          className="flex items-center gap-1 px-2 py-0.5 text-[11px] rounded-full border border-accent/30 bg-accent/[0.06] text-foreground hover:bg-accent/[0.12] transition-colors"
        >
          <Plus className="w-2.5 h-2.5 text-accent" />
          {skill}
        </button>
      ))}
      <button
        onClick={() => setDismissed(true)}
        className="w-4 h-4 rounded-full flex items-center justify-center hover:bg-foreground/10 text-foreground/30 hover:text-foreground/60 transition-colors"
        aria-label="Dismiss suggestions"
      >
        <X className="w-2.5 h-2.5" />
      </button>
    </div>
  );
}
