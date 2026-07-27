---
Task ID: brand-1
Agent: main (Super Z)
Task: Create custom logo and icons for Atlas and upload them into the project.

Work Log:
- Surveyed existing branding: `public/logo.svg` was the generic z.ai placeholder; `layout.tsx` pointed icons to an external CDN URL; no manifest, no apple-icon, no real Atlas identity.
- Designed the Atlas mark: a vermillion rounded squircle containing a white geometric "A" with a small ink-black sphere at the apex (referencing Atlas the Titan holding up the celestial sphere).
- Hand-authored 5 SVG sources: `public/logo.svg` (32px mark), `public/logo-mark.svg` (64px mark), `public/logo-horizontal.svg` (light-bg lockup with "Atlas" serif wordmark), `public/logo-horizontal-dark.svg` (dark-bg variant), `public/logo-white.svg` (monochrome white for dark surfaces).
- Created `src/app/icon.svg` (Next.js auto-detected favicon).
- Wrote `scripts/generate-atlas-icons.py` (persisted per Script Persistence Rule) and generated:
  - `src/app/apple-icon.png` (180×180, Next.js auto-detected)
  - `public/icons/favicon-16.png`, `favicon-32.png` (browser favicons)
  - `public/icons/icon-192.png`, `icon-512.png` (PWA any-purpose)
  - `public/icons/icon-maskable-512.png` (PWA maskable, 70% safe zone)
  - `public/favicon.ico` (multi-size 16/32/48 ICO)
  - `public/og-image.png` (1200×630, dark ink bg + vermillion glow + Atlas wordmark + tagline + URL strip)
- Verified OG image and icon visually via z-ai vision CLI — both confirmed clean and on-brand.
- Wrote `public/manifest.json` with full PWA metadata: name, short_name, description, theme_color (#FF5C39), background_color (#0A0A0A), 5 icons (any + maskable), and 2 app shortcuts (Builder, Demo).
- Rewrote `src/app/layout.tsx` with: metadataBase, title template, manifest link, full icon set (SVG + ICO + PNGs + apple), appleWebApp config, openGraph image (1200×630), twitter card, robots config, and viewport themeColor for light/dark.
- Updated `src/components/atlas/navbar.tsx`: replaced text-only "Atlas." wordmark with logo-mark.svg (28px) + serif "Atlas" + accent dot, added hover rotate/scale on the mark.
- Updated `src/components/atlas/footer.tsx`: same lockup at 40px in the masthead.
- Updated `src/app/builder/page.tsx`: 20px logo-mark in the builder header next to "Atlas.builder" lockup.
- Verified via curl against the running dev server: all icon endpoints return 200, manifest serves correctly, head metadata includes theme-color (light+dark), manifest link, OG image absolute URL, apple-mobile-web-app-title, all 6 icon link variants, and the navbar HTML now references `/logo-mark.svg`.

Stage Summary:
- Atlas now has a complete, custom brand identity system: 5 SVG sources + 7 PNG icons + 1 ICO + 1 OG image + web manifest.
- All assets live under `/home/z/my-project/public/` (and `src/app/icon.svg`, `src/app/apple-icon.png` for Next.js auto-detection).
- The generation script `scripts/generate-atlas-icons.py` is persisted and re-runnable if the brand needs iteration.
- Navbar, footer, and builder header all use the new logo-mark. Published portfolio viewer (`/p/[slug]`) intentionally left as text-only (that surface is the user's brand, not Atlas's).
- Browser tab will now show the vermillion "A" favicon; PWA install on iOS/Android will show the squircle icon; social shares will show the branded OG image.
