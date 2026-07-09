"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImageIcon, Loader2, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ProjectThumbnailProps {
  project: { name: string; role: string; outcome: string; thumbnail?: string };
  onGenerate: (dataUri: string) => void;
  radius: number;
  template: string;
}

export default function ProjectThumbnail({
  project,
  onGenerate,
  radius,
  template,
}: ProjectThumbnailProps) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const generate = async () => {
    setLoading(true);
    try {
      // Build a meaningful prompt, falling back to a generic one if fields are empty
      const parts = [project.name, project.role, project.outcome].filter((s) => s && s.trim() && !s.startsWith("New project") && !s.startsWith("Your role"));
      const prompt = parts.length > 0
        ? parts.join(". ")
        : "abstract creative work, design, technology, innovation";
      const res = await fetch("/api/atlas/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.dataUri) {
        onGenerate(data.dataUri);
        toast({
          title: "Thumbnail generated",
          description: "AI image applied to this project.",
        });
      } else {
        toast({
          title: "Image generation failed",
          description: data.detail || "Try again.",
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Image generation failed",
        description: "Network error. Try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Brutalist template: no thumbnails (raw aesthetic)
  if (template === "brutalist") return null;

  // Minimal template: no thumbnails (restrained)
  if (template === "minimal") return null;

  if (project.thumbnail) {
    return (
      <div className="relative group/thumb" style={{ borderRadius: radius }}>
        <img
          src={project.thumbnail}
          alt={project.name}
          className="w-full aspect-[4/3] object-cover"
          style={{ borderRadius: radius }}
        />
        <button
          onClick={generate}
          disabled={loading}
          data-cursor="regen"
          className="absolute inset-0 flex items-center justify-center bg-background/70 opacity-0 group-hover/thumb:opacity-100 transition-opacity"
          style={{ borderRadius: radius }}
          aria-label="Regenerate thumbnail"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin text-accent" />
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-foreground">
              <RefreshCw className="w-3.5 h-3.5" />
              Regenerate
            </div>
          )}
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={generate}
      disabled={loading}
      data-cursor="generate"
      className="w-full aspect-[4/3] flex flex-col items-center justify-center gap-2 border border-dashed border-border hover:border-accent/40 hover:bg-accent/[0.04] transition-colors group"
      style={{ borderRadius: radius }}
      aria-label="Generate thumbnail"
    >
      {loading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin text-accent" />
          <span className="label-mono text-foreground/40">generating…</span>
        </>
      ) : (
        <>
          <ImageIcon className="w-5 h-5 text-foreground/40 group-hover:text-accent transition-colors" />
          <span className="label-mono text-foreground/40 group-hover:text-accent transition-colors">
            Generate thumbnail
          </span>
        </>
      )}
    </button>
  );
}
