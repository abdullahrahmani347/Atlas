"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FolderOpen, Plus, Trash2, ChevronDown } from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";
import { useToast } from "@/hooks/use-toast";

export default function PortfolioDropdown() {
  const [open, setOpen] = useState(false);
  const {
    savedPortfolios,
    loadSavedPortfolios,
    loadPortfolio,
    deletePortfolio,
    newPortfolio,
    id: currentId,
    dirty,
    saving,
  } = usePortfolioStore();
  const { toast } = useToast();

  useEffect(() => {
    loadSavedPortfolios();
  }, [loadSavedPortfolios]);

  const handleLoad = async (pid: string) => {
    setOpen(false);
    const ok = await loadPortfolio(pid);
    if (ok) {
      toast({ title: "Portfolio loaded" });
    } else {
      toast({
        title: "Couldn't load portfolio",
        description: "The server may be restarting. Try again in a moment.",
        variant: "destructive",
      });
    }
  };

  const handleNew = () => {
    newPortfolio();
    setOpen(false);
    toast({ title: "New portfolio", description: "Fresh canvas." });
  };

  const handleDelete = async (e: React.MouseEvent, pid: string) => {
    e.stopPropagation();
    await deletePortfolio(pid);
    toast({ title: "Portfolio deleted" });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        data-cursor="open"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-foreground/[0.04] transition-colors text-sm text-foreground/70 hover:text-foreground"
        aria-label="Saved portfolios"
        aria-expanded={open}
      >
        <FolderOpen className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">My portfolios</span>
        {dirty && (
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" title="Unsaved changes" />
        )}
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 mt-2 w-72 glass-strong rounded-2xl overflow-hidden z-50 shadow-2xl"
            >
              <div className="p-2">
                <button
                  onClick={handleNew}
                  data-cursor="new"
                  className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-foreground/[0.05] transition-colors text-sm text-foreground/80 hover:text-foreground"
                >
                  <Plus className="w-4 h-4 text-accent" />
                  New portfolio
                </button>

                {savedPortfolios.length > 0 && (
                  <>
                    <div className="h-px bg-border my-1" />
                    <div className="label-mono text-foreground/30 px-3 py-1.5">Saved</div>
                  </>
                )}

                <div className="max-h-72 overflow-y-auto">
                  {savedPortfolios.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => handleLoad(p.id)}
                      data-cursor="open"
                      className={`group flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer transition-colors ${
                        p.id === currentId
                          ? "bg-accent/[0.08]"
                          : "hover:bg-foreground/[0.05]"
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-foreground/90 truncate">
                          {p.heroHeadline || p.title || "Untitled"}
                        </div>
                        <div className="label-mono text-foreground/30 mt-0.5">
                          {new Date(p.updatedAt).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                          })}{" "}
                          · {p.template}
                        </div>
                      </div>
                      <button
                        onClick={(e) => handleDelete(e, p.id)}
                        data-cursor="delete"
                        className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-full flex items-center justify-center hover:bg-destructive/20 text-foreground/40 hover:text-destructive transition-all"
                        aria-label="Delete portfolio"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {saving && (
                  <div className="label-mono text-foreground/40 px-3 py-2 border-t border-border mt-1">
                    saving…
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
