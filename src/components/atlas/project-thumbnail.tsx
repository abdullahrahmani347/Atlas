"use client";

import { useState, useRef } from "react";
import { ImageIcon, Loader2, RefreshCw, Upload } from "lucide-react";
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
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const generate = async () => {
    setLoading(true);
    try {
      const parts = [project.name, project.role, project.outcome].filter(
        (s) => s && s.trim() && !s.startsWith("New project") && !s.startsWith("Your role")
      );
      const prompt =
        parts.length > 0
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
        toast({ title: "Thumbnail generated", description: "Unique artwork applied." });
      } else {
        throw new Error(data.detail || "No image data");
      }
    } catch (err) {
      toast({
        title: "Image generation failed",
        description: err instanceof Error ? err.message : "Try uploading instead.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast({ title: "File too large", description: "Max 2MB.", variant: "destructive" });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      onGenerate(reader.result as string);
      toast({ title: "Image uploaded" });
    };
    reader.readAsDataURL(file);
  };

  if (template === "brutalist") return null;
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
        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-background/70 opacity-0 group-hover/thumb:opacity-100 transition-opacity" style={{ borderRadius }}>
          <button onClick={generate} disabled={loading} data-cursor="regen" className="flex items-center gap-1.5 text-xs text-foreground hover:text-accent" aria-label="Regenerate">
            {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
            Regenerate
          </button>
          <button onClick={() => fileInputRef.current?.click()} data-cursor="upload" className="flex items-center gap-1.5 text-xs text-foreground hover:text-accent" aria-label="Upload new">
            <Upload className="w-3.5 h-3.5" />
            Upload
          </button>
        </div>
        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
      </div>
    );
  }

  return (
    <div className="w-full aspect-[4/3] flex flex-col items-center justify-center gap-2 border border-dashed border-border hover:border-accent/40 hover:bg-accent/[0.04] transition-colors group" style={{ borderRadius: radius }}>
      {loading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin text-accent" />
          <span className="label-mono text-foreground/40">generating…</span>
        </>
      ) : (
        <div className="flex items-center gap-3">
          <button onClick={generate} data-cursor="generate" className="flex flex-col items-center gap-1" aria-label="Generate thumbnail">
            <ImageIcon className="w-5 h-5 text-foreground/40 group-hover:text-accent transition-colors" />
            <span className="label-mono text-foreground/40 group-hover:text-accent transition-colors">Generate</span>
          </button>
          <div className="w-px h-8 bg-border" />
          <button onClick={() => fileInputRef.current?.click()} data-cursor="upload" className="flex flex-col items-center gap-1" aria-label="Upload image">
            <Upload className="w-5 h-5 text-foreground/40 group-hover:text-accent transition-colors" />
            <span className="label-mono text-foreground/40 group-hover:text-accent transition-colors">Upload</span>
          </button>
        </div>
      )}
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
    </div>
  );
}
