"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, RefreshCw, Minimize, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Tone = "rewrite" | "shorter" | "confident";

interface EditableTextProps {
  value: string;
  onChange: (value: string) => void;
  context?: string; // e.g. "hero headline" / "about" / "project name"
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  style?: React.CSSProperties;
  placeholder?: string;
  multiline?: boolean;
  /** Disable AI controls (e.g. for skill tags) */
  noAi?: boolean;
}

const TONE_CONFIG: { tone: Tone; icon: React.ElementType; label: string }[] = [
  { tone: "rewrite", icon: RefreshCw, label: "Rewrite" },
  { tone: "shorter", icon: Minimize, label: "Shorter" },
  { tone: "confident", icon: Zap, label: "More confident" },
];

export default function EditableText({
  value,
  onChange,
  context,
  as: Tag = "p",
  className = "",
  style,
  placeholder = "Click to edit…",
  multiline = false,
  noAi = false,
}: EditableTextProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [rewriting, setRewriting] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Only sync draft from external value changes when NOT actively editing
    // (prevents overwriting user's in-progress edit when AI rewrite fires)
    if (!editing) {
      setDraft(value);
    }
  }, [value, editing]);

  useEffect(() => {
    if (editing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.select();
      // Auto-resize
      const el = textareaRef.current;
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    }
  }, [editing]);

  const commit = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== value) {
      onChange(trimmed);
    } else {
      setDraft(value);
    }
    setEditing(false);
  };

  const cancel = () => {
    setDraft(value);
    setEditing(false);
  };

  const rewrite = useCallback(
    async (tone: Tone) => {
      if (!value.trim() || rewriting) return;
      setRewriting(true);
      try {
        const res = await fetch("/api/atlas/rewrite", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: value, tone, context }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data.text) {
          onChange(data.text);
          toast({
            title: "Rewritten",
            description: `${TONE_CONFIG.find((t) => t.tone === tone)?.label} applied`,
          });
        }
      } catch (err) {
        toast({
          title: "Rewrite failed",
          description: "Try again in a moment.",
          variant: "destructive",
        });
      } finally {
        setRewriting(false);
      }
    },
    [value, rewriting, context, onChange, toast]
  );

  if (editing) {
    return (
      <textarea
        ref={textareaRef}
        value={draft}
        onChange={(e) => {
          setDraft(e.target.value);
          const el = e.target;
          el.style.height = "auto";
          el.style.height = `${el.scrollHeight}px`;
        }}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !multiline) {
            e.preventDefault();
            commit();
          }
          if (e.key === "Escape") {
            e.preventDefault();
            cancel();
          }
        }}
        className={`${className} bg-transparent border border-accent/40 rounded px-1 -mx-1 outline-none resize-none w-full`}
        style={style}
        rows={multiline ? 3 : 1}
      />
    );
  }

  return (
    <div
      className="relative group/edit"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => {
        setShowControls(false);
      }}
    >
      <Tag
        className={`${className} cursor-text transition-colors`}
        style={style}
        onClick={() => setEditing(true)}
        title="Click to edit"
      >
        {value || <span className="opacity-30">{placeholder}</span>}
      </Tag>

      {/* AI rewrite controls */}
      <AnimatePresence>
        {showControls && !noAi && value && !editing && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute -top-9 right-0 z-20 flex items-center gap-0.5 px-1 py-0.5 rounded-full glass-strong shadow-lg"
          >
            {TONE_CONFIG.map(({ tone, icon: Icon, label }) => (
              <button
                key={tone}
                onClick={(e) => {
                  e.stopPropagation();
                  rewrite(tone);
                }}
                disabled={rewriting}
                title={label}
                aria-label={label}
                className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-accent/20 text-foreground/60 hover:text-accent transition-colors disabled:opacity-40"
              >
                {rewriting ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <Icon className="w-3 h-3" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rewrite shimmer overlay */}
      {rewriting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 pointer-events-none rounded"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,92,57,0.15), transparent)",
            backgroundSize: "200% 100%",
            animation: "shimmer 1.2s infinite",
          }}
        />
      )}
    </div>
  );
}
