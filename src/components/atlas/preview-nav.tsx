"use client";

import { usePortfolioStore } from "@/store/portfolio-store";
import { PAGES, type PageId } from "@/lib/atlas/types";

export default function PreviewNav({
  color,
  accent,
  dark,
  radius,
}: {
  color: string;
  accent: string;
  dark: boolean;
  radius: number;
}) {
  const { currentPage, navigateTo, heroHeadline } = usePortfolioStore();

  const navItems = PAGES.filter((p) => p.id !== "case-study");

  return (
    <div
      className="flex items-center justify-between gap-2 pb-3 mb-4 border-b"
      style={{
        borderColor: dark ? "rgba(242,239,230,0.08)" : "rgba(8,7,12,0.08)",
      }}
    >
      {/* Logo / name */}
      <button
        onClick={() => navigateTo("home")}
        className="font-serif text-sm flex items-center gap-1 transition-opacity hover:opacity-70"
        style={{ color }}
      >
        {(heroHeadline || "Your Name").split(" ")[0]}
        <span style={{ color: accent }}>.</span>
      </button>

      {/* Nav links */}
      <div className="flex items-center gap-0.5">
        {navItems.map((page) => (
          <button
            key={page.id}
            onClick={() => navigateTo(page.id as PageId)}
            className="px-2.5 py-1 rounded-full text-[11px] transition-colors"
            style={{
              color: currentPage === page.id ? accent : color,
              opacity: currentPage === page.id ? 1 : 0.5,
              background: currentPage === page.id ? `${accent}11` : "transparent",
            }}
          >
            {page.navLabel}
          </button>
        ))}
      </div>
    </div>
  );
}
