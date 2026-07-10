"use client";

import { useState } from "react";
import { Image as ImageIcon, Loader2, Download } from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";
import { THEMES } from "@/lib/atlas/types";
import { useToast } from "@/hooks/use-toast";

function escapeXml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

function generateOgSvg(): string {
  const s = usePortfolioStore.getState();
  const theme = THEMES[s.theme];
  const headline = s.heroHeadline || "Your portfolio headline";
  const subhead = s.heroSubhead || "Built with Atlas";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#08070C" />
      <stop offset="100%" stop-color="#15111D" />
    </linearGradient>
    <radialGradient id="glow" cx="30%" cy="30%" r="60%">
      <stop offset="0%" stop-color="${theme.primary}" stop-opacity="0.12" />
      <stop offset="100%" stop-color="${theme.primary}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)" />
  <rect width="1200" height="630" fill="url(#glow)" />
  <text x="80" y="120" font-family="'JetBrains Mono', monospace" font-size="14" fill="${theme.primary}" letter-spacing="3" opacity="0.6">PORTFOLIO · BUILT WITH ATLAS</text>
  <text x="80" y="320" font-family="'Instrument Serif', Georgia, serif" font-size="64" fill="#F2EFE6" font-weight="400">${escapeXml(headline.slice(0, 50))}</text>
  <text x="80" y="390" font-family="'Instrument Serif', Georgia, serif" font-size="28" fill="#8A8794" font-style="italic">${escapeXml(subhead.slice(0, 60))}</text>
  <rect x="80" y="560" width="120" height="2" fill="${theme.primary}" opacity="0.5" />
  <text x="80" y="595" font-family="'JetBrains Mono', monospace" font-size="12" fill="#8A8794" letter-spacing="2">atlas.so</text>
</svg>`;
}

export default function OgImageGenerator() {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const generate = () => {
    const svg = generateOgSvg();
    const dataUri = `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
    setPreview(dataUri);
    setOpen(true);
  };

  const download = () => {
    if (!preview) return;
    const s = usePortfolioStore.getState();
    const slug = (s.heroHeadline || "og-image")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 30);
    const a = document.createElement("a");
    a.href = preview;
    a.download = `${slug}-og.svg`;
    a.click();
    toast({ title: "OG image downloaded" });
  };

  return (
    <>
      <button
        onClick={generate}
        data-cursor="og"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-xs hover:border-accent/40 hover:bg-accent/[0.06] text-foreground/70 hover:text-foreground transition-colors"
      >
        <ImageIcon className="w-3 h-3" />
        OG image
      </button>

      {open && preview && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <div
            className="glass-strong rounded-3xl w-full max-w-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-serif text-xl">OG image preview</h3>
                <p className="label-mono text-foreground/40 mt-0.5">1200×630 · for social shares</p>
              </div>
              <button
                onClick={download}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent text-background text-xs font-medium hover:opacity-90 transition-opacity"
              >
                <Download className="w-3 h-3" />
                Download SVG
              </button>
            </div>
            <img
              src={preview}
              alt="OG image preview"
              className="w-full rounded-xl border border-border"
            />
          </div>
        </div>
      )}
    </>
  );
}
