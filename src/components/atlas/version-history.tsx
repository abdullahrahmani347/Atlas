"use client";

import { useState, useEffect } from "react";
import { History, RotateCcw, X } from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";
import { useToast } from "@/hooks/use-toast";

interface Version {
  timestamp: number;
  heroHeadline: string;
  heroSubhead: string;
  about: string;
  cta: string;
  label: string;
}

const MAX_VERSIONS = 20;

export default function VersionHistory() {
  const [open, setOpen] = useState(false);
  const [versions, setVersions] = useState<Version[]>([]);
  const { toast } = useToast();
  const store = usePortfolioStore();

  // Capture a version whenever heroHeadline or about changes (debounced)
  useEffect(() => {
    const t = setTimeout(() => {
      if (!store.heroHeadline && !store.about) return;
      setVersions((prev) => {
        const newVersion: Version = {
          timestamp: Date.now(),
          heroHeadline: store.heroHeadline,
          heroSubhead: store.heroSubhead,
          about: store.about,
          cta: store.cta,
          label: getRelativeLabel(Date.now()),
        };
        // Don't add if identical to last version
        if (prev.length > 0 && prev[0].heroHeadline === newVersion.heroHeadline && prev[0].about === newVersion.about) {
          return prev;
        }
        return [newVersion, ...prev].slice(0, MAX_VERSIONS);
      });
    }, 3000);
    return () => clearTimeout(t);
  }, [store.heroHeadline, store.heroSubhead, store.about, store.cta]);

  const restore = (v: Version) => {
    store.setField("heroHeadline", v.heroHeadline);
    store.setField("heroSubhead", v.heroSubhead);
    store.setField("about", v.about);
    store.setField("cta", v.cta);
    toast({ title: "Restored", description: `From ${v.label}` });
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        data-cursor="history"
        disabled={versions.length === 0}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-xs hover:border-accent/40 hover:bg-accent/[0.06] text-foreground/70 hover:text-foreground transition-colors disabled:opacity-30"
      >
        <History className="w-3 h-3" />
        History
        {versions.length > 0 && (
          <span className="text-accent text-[10px]">{versions.length}</span>
        )}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <div
            className="glass-strong rounded-2xl w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-serif text-xl">Version history</h3>
                <p className="label-mono text-foreground/40 mt-0.5">Click to restore</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-foreground/10 flex items-center justify-center text-foreground/50 hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto space-y-1">
              {versions.length === 0 ? (
                <div className="text-center py-8 text-sm text-foreground/40">
                  No versions yet. Edit your portfolio to create history.
                </div>
              ) : (
                versions.map((v, i) => (
                  <button
                    key={v.timestamp}
                    onClick={() => restore(v)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-foreground/[0.04] transition-colors text-left group"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-foreground/40 group-hover:text-accent transition-colors flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-foreground/80 truncate">
                        {v.heroHeadline || "Untitled version"}
                      </div>
                      <div className="label-mono text-foreground/30 mt-0.5">
                        {v.label}
                        {i === 0 && " · current"}
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function getRelativeLabel(ts: number): string {
  const diff = Date.now() - ts;
  if (diff < 60000) return "just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)} min ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return `${Math.floor(diff / 86400000)}d ago`;
}
