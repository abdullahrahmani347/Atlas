"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, X, Loader2, Sparkles, FileText } from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";
import { useToast } from "@/hooks/use-toast";

type Step = "role" | "project" | "goal" | "import";

interface OnboardingProps {
  onComplete: (prompt: string) => void;
  onClose: () => void;
  initialStep?: Step;
}

const ROLE_PRESETS = [
  "Product designer",
  "Software engineer",
  "Brand designer",
  "Writer",
  "Founder",
  "Data scientist",
  "Photographer",
  "Other",
];

const GOAL_PRESETS = [
  "Staff/senior role at a startup",
  "Freelance clients",
  "Co-founder / partner",
  "Investor / advisor role",
  "Speaking & teaching",
  "Just want a better portfolio",
];

export default function GuidedOnboarding({ onComplete, onClose, initialStep = "role" }: OnboardingProps) {
  const [step, setStep] = useState<Step>(initialStep);
  const [role, setRole] = useState("");
  const [years, setYears] = useState("");
  const [project, setProject] = useState("");
  const [outcome, setOutcome] = useState("");
  const [goal, setGoal] = useState("");
  const [importText, setImportText] = useState("");
  const [importing, setImporting] = useState(false);
  const { importFromText } = usePortfolioStore();
  const { toast } = useToast();

  // Reset state when initialStep changes (i.e., when reopened with a different tab)
  useEffect(() => {
    setStep(initialStep);
  }, [initialStep]);

  const canProceed = () => {
    if (step === "role") return role.trim().length > 1;
    if (step === "project") return project.trim().length > 2;
    if (step === "goal") return goal.trim().length > 1;
    return false;
  };

  const buildPrompt = () => {
    const parts = [
      `I'm a ${role}${years ? ` with ${years} years of experience` : ""}.`,
      project ? `My strongest project: ${project}${outcome ? ` — ${outcome}` : ""}.` : "",
      goal ? `What I want next: ${goal}.` : "",
    ].filter(Boolean);
    return parts.join(" ");
  };

  const handleFinish = () => {
    onComplete(buildPrompt());
  };

  const handleImport = async () => {
    if (importText.trim().length < 20) return;
    setImporting(true);
    const ok = await importFromText(importText);
    setImporting(false);
    if (ok) {
      toast({
        title: "Portfolio imported",
        description: "Atlas extracted your content. Edit anything inline.",
      });
      onClose();
    } else {
      toast({
        title: "Import failed",
        description: "Try pasting more detail or use the guided flow.",
        variant: "destructive",
      });
    }
  };

  const steps: Step[] = ["role", "project", "goal"];
  const currentIdx = steps.indexOf(step);
  const progress = step === "import" ? 100 : ((currentIdx + 1) / steps.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 20, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="glass-strong rounded-3xl w-full max-w-lg p-7 sm:p-9 relative"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-foreground/10 flex items-center justify-center text-foreground/50 hover:text-foreground transition-colors"
          aria-label="Close onboarding"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Progress bar */}
        <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-3xl overflow-hidden">
          <motion.div
            className="h-full bg-accent"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        {/* Mode toggle — guided vs import */}
        <div className="flex gap-1 mb-6 p-1 rounded-full glass">
          <button
            onClick={() => setStep("role")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-full text-xs transition-colors ${
              step !== "import" ? "bg-foreground text-background" : "text-foreground/60 hover:text-foreground"
            }`}
          >
            <Sparkles className="w-3 h-3" />
            Guided
          </button>
          <button
            onClick={() => setStep("import")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-full text-xs transition-colors ${
              step === "import" ? "bg-foreground text-background" : "text-foreground/60 hover:text-foreground"
            }`}
          >
            <FileText className="w-3 h-3" />
            Paste LinkedIn / resume
          </button>
        </div>

        <AnimatePresence mode="wait">
          {step === "role" && (
            <motion.div
              key="role"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <div className="label-mono text-accent mb-2">01 / 03</div>
              <h3 className="font-serif text-2xl sm:text-3xl mb-1">What do you do?</h3>
              <p className="text-sm text-foreground/60 mb-5">Pick one or write your own.</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {ROLE_PRESETS.map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                      role === r
                        ? "border-accent bg-accent/10 text-foreground"
                        : "border-border text-foreground/60 hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Or type your role…"
                className="w-full bg-transparent border-b border-border pb-2 text-lg outline-none focus:border-accent transition-colors"
              />
              <div className="mt-4">
                <input
                  value={years}
                  onChange={(e) => setYears(e.target.value)}
                  placeholder="Years of experience (optional)"
                  className="w-full bg-transparent border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-accent transition-colors"
                />
              </div>
            </motion.div>
          )}

          {step === "project" && (
            <motion.div
              key="project"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <div className="label-mono text-accent mb-2">02 / 03</div>
              <h3 className="font-serif text-2xl sm:text-3xl mb-1">Your strongest work?</h3>
              <p className="text-sm text-foreground/60 mb-5">The project you'd lead a pitch with.</p>
              <input
                value={project}
                onChange={(e) => setProject(e.target.value)}
                placeholder="e.g. Checkout redesign at a fintech"
                autoFocus
                className="w-full bg-transparent border-b border-border pb-2 text-lg outline-none focus:border-accent transition-colors mb-4"
              />
              <input
                value={outcome}
                onChange={(e) => setOutcome(e.target.value)}
                placeholder="Outcome if you have one (e.g. +23% conversion)"
                className="w-full bg-transparent border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-accent transition-colors"
              />
            </motion.div>
          )}

          {step === "goal" && (
            <motion.div
              key="goal"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <div className="label-mono text-accent mb-2">03 / 03</div>
              <h3 className="font-serif text-2xl sm:text-3xl mb-1">What do you want next?</h3>
              <p className="text-sm text-foreground/60 mb-5">This shapes your call-to-action.</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {GOAL_PRESETS.map((g) => (
                  <button
                    key={g}
                    onClick={() => setGoal(g)}
                    className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                      goal === g
                        ? "border-accent bg-accent/10 text-foreground"
                        : "border-border text-foreground/60 hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
              <input
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="Or type your goal…"
                className="w-full bg-transparent border-b border-border pb-2 text-lg outline-none focus:border-accent transition-colors"
              />
            </motion.div>
          )}

          {step === "import" && (
            <motion.div
              key="import"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <div className="label-mono text-accent mb-2">Import</div>
              <h3 className="font-serif text-2xl sm:text-3xl mb-1">Paste your LinkedIn or resume.</h3>
              <p className="text-sm text-foreground/60 mb-5">
                Atlas will extract your role, projects, and skills automatically.
              </p>
              <textarea
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                placeholder="Paste your LinkedIn about section, resume summary, or any bio text here…"
                rows={7}
                className="w-full bg-transparent border border-border rounded-xl p-3 text-sm outline-none focus:border-accent transition-colors resize-none font-mono"
                autoFocus
              />
              <div className="label-mono text-foreground/30 mt-2">
                {importText.trim().length} chars · minimum 20
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-7">
          {step !== "import" && currentIdx > 0 ? (
            <button
              onClick={() => setStep(steps[currentIdx - 1])}
              className="flex items-center gap-1.5 text-sm text-foreground/60 hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          ) : (
            <div />
          )}

          {step === "import" ? (
            <button
              onClick={handleImport}
              disabled={importText.trim().length < 20 || importing}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-medium hover:bg-accent transition-colors disabled:opacity-40"
            >
              {importing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Extracting…
                </>
              ) : (
                <>
                  Extract portfolio
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          ) : currentIdx < steps.length - 1 ? (
            <button
              onClick={() => setStep(steps[currentIdx + 1])}
              disabled={!canProceed()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-medium hover:bg-accent transition-colors disabled:opacity-40"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              disabled={!canProceed()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-background text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-40"
            >
              <Sparkles className="w-4 h-4" />
              Generate my portfolio
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
