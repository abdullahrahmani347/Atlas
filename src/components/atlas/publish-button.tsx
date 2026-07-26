"use client";

import { useState } from "react";
import { Globe, Loader2, Copy, Check, Sparkles } from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";
import { useToast } from "@/hooks/use-toast";

export default function PublishButton() {
  const [published, setPublished] = useState<{ url: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const { publish, publishedSlug, heroHeadline, publishing } = usePortfolioStore();
  const { toast } = useToast();

  const handlePublish = async () => {
    const result = await publish();
    if (result) {
      setPublished({ url: result.url });
      toast({
        title: result.alreadyPublished ? "Already live" : "Portfolio published",
        description: result.url,
      });
    } else {
      toast({
        title: "Publish failed",
        description: "Save your portfolio first, then try again.",
        variant: "destructive",
      });
    }
  };

  const handleCopy = () => {
    const url = published?.url || (publishedSlug ? `/p/${publishedSlug}` : "");
    if (url) {
      const fullUrl = `${window.location.origin}${url}`;
      navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({ title: "Link copied to clipboard" });
    }
  };

  // If already published, show the published state
  if (publishedSlug && !published) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/[0.06] text-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-accent">/p/{publishedSlug}</span>
        </div>
        <button
          onClick={handleCopy}
          data-cursor="copy"
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-border hover:border-accent/40 text-xs text-foreground/60 hover:text-foreground transition-colors"
        >
          {copied ? <Check className="w-3 h-3 text-accent" /> : <Copy className="w-3 h-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={handlePublish}
        disabled={publishing || !heroHeadline}
        data-cursor="publish"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent text-background text-xs font-medium hover:opacity-90 transition-opacity disabled:opacity-40"
      >
        {publishing ? (
          <>
            <Loader2 className="w-3 h-3 animate-spin" />
            Publishing…
          </>
        ) : (
          <>
            <Globe className="w-3 h-3" />
            Publish
          </>
        )}
      </button>

      {/* Published modal */}
      {published && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
          onClick={() => setPublished(null)}
        >
          <div
            className="glass-strong rounded-3xl w-full max-w-md p-8 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Success sparkle */}
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-5">
              <Sparkles className="w-7 h-7 text-accent" />
            </div>

            <h3 className="font-serif text-2xl mb-2">Your portfolio is live.</h3>
            <p className="text-sm text-foreground/60 mb-6">
              Share this link with recruiters, clients, and collaborators.
            </p>

            {/* URL display */}
            <div className="flex items-center gap-2 p-3 rounded-xl glass mb-5">
              <Globe className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="font-mono text-sm text-foreground/90 flex-1 truncate">
                {typeof window !== "undefined" ? window.location.origin : ""}{published.url}
              </span>
              <button
                onClick={handleCopy}
                data-cursor="copy"
                className="w-7 h-7 rounded-lg hover:bg-foreground/10 flex items-center justify-center text-foreground/60 hover:text-foreground transition-colors"
                aria-label="Copy link"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-accent" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setPublished(null)}
                className="flex-1 px-4 py-2.5 rounded-full border border-border text-sm text-foreground/70 hover:text-foreground hover:bg-foreground/[0.04] transition-colors"
              >
                Keep editing
              </button>
              <a
                href={published.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="view"
                className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-foreground text-background text-sm font-medium hover:bg-accent transition-colors"
              >
                View live
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
