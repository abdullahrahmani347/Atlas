import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ImageRequest {
  prompt: string;
  style?: "default" | "mesh" | "geometric" | "typographic" | "minimal";
}

/**
 * Generates a context-aware, on-brand SVG thumbnail for a portfolio project.
 *
 * Instead of random shapes, this analyzes the project prompt to:
 * 1. Detect the domain (design, engineering, fintech, health, etc.)
 * 2. Pick a visual pattern that matches the domain
 * 3. Use the Atlas brand palette (vermillion + ink + cream)
 * 4. Generate a unique but cohesive composition
 */
export async function POST(req: NextRequest) {
  try {
    const { prompt, style = "default" } = (await req.json()) as ImageRequest;

    if (!prompt) {
      return NextResponse.json({ error: "prompt is required" }, { status: 400 });
    }

    const seed = hashString(prompt);
    const context = analyzeContext(prompt);
    const svg = generateSvg(seed, context, style);
    const dataUri = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

    return NextResponse.json({ dataUri });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[atlas/image] error:", message);
    return NextResponse.json(
      { error: "Image generation failed", detail: message },
      { status: 500 }
    );
  }
}

// ---------- Context analysis ----------

interface ProjectContext {
  domain: "design" | "engineering" | "fintech" | "health" | "education" | "media" | "commerce" | "generic";
  keywords: string[];
  hasMetrics: boolean;
  metricValue: string | null;
}

function analyzeContext(prompt: string): ProjectContext {
  const lower = prompt.toLowerCase();

  const domains: Record<ProjectContext["domain"], string[]> = {
    design: ["design", "ux", "ui", "brand", "logo", "typography", "layout", "figma", "sketch", "creative", "visual", "identity", "art direction"],
    engineering: ["engineer", "develop", "code", "software", "api", "backend", "frontend", "fullstack", "full-stack", "react", "node", "python", "system", "architecture", "devops", "infrastructure"],
    fintech: ["fintech", "finance", "banking", "payment", "checkout", "transaction", "money", "invest", "crypto", "wallet", "trading"],
    health: ["health", "medical", "healthcare", "patient", "clinic", "wellness", "fitness", "therapy", "mental"],
    education: ["education", "learning", "course", "student", "teach", "school", "university", "training", "academy"],
    media: ["media", "content", "video", "audio", "podcast", "streaming", "publishing", "journalism", "news"],
    commerce: ["commerce", "retail", "shop", "store", "product", "marketplace", "e-commerce", "sales"],
    generic: [],
  };

  let bestDomain: ProjectContext["domain"] = "generic";
  let bestScore = 0;

  for (const [domain, keywords] of Object.entries(domains)) {
    const score = keywords.filter((k) => lower.includes(k)).length;
    if (score > bestScore) {
      bestScore = score;
      bestDomain = domain as ProjectContext["domain"];
    }
  }

  // Extract metrics (e.g. "+34%", "200k users", "1.2s")
  const metricMatch = prompt.match(/(\+?\d+\.?\d*\s*[%kKmM]?)/);
  const hasMetrics = /\d+\s*[%kKmM]/.test(prompt);

  return {
    domain: bestDomain,
    keywords: lower.split(/\s+/).filter((w) => w.length > 3).slice(0, 5),
    hasMetrics,
    metricValue: metricMatch ? metricMatch[1] : null,
  };
}

// ---------- SVG generation ----------

function generateSvg(seed: number, context: ProjectContext, style: string = "default"): string {
  const patterns: Record<ProjectContext["domain"], (seed: number, ctx: ProjectContext) => string> = {
    design: generateDesignPattern,
    engineering: generateEngineeringPattern,
    fintech: generateFintechPattern,
    health: generateHealthPattern,
    education: generateEducationPattern,
    media: generateMediaPattern,
    commerce: generateCommercePattern,
    generic: generateGenericPattern,
  };

  const patternFn = patterns[context.domain] || patterns.generic;
  const shapes = patternFn(seed, context);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0D0B14" />
      <stop offset="100%" stop-color="#15111D" />
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FF5C39" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#FF5C39" stop-opacity="0" />
    </radialGradient>
    <filter id="softBlur"><feGaussianBlur stdDeviation="2" /></filter>
  </defs>
  <rect width="400" height="300" fill="url(#bg)" />
  <rect width="400" height="300" fill="url(#glow)" />
  ${shapes}
  <!-- Domain label -->
  <text x="20" y="280" font-family="'JetBrains Mono', monospace" font-size="9" fill="#FF5C39" opacity="0.5" letter-spacing="2">
    ${context.domain.toUpperCase()}
  </text>
</svg>`;
}

// ---------- Domain-specific patterns ----------

function generateDesignPattern(seed: number, _ctx: ProjectContext): string {
  // Design: color swatches, grid lines, geometric composition
  const s = seed;
  const shapes: string[] = [];

  // Large color block
  const blockX = 40 + (s % 120);
  const blockY = 30 + ((s >> 3) % 80);
  const blockW = 120 + (s % 80);
  const blockH = 80 + ((s >> 5) % 60);
  shapes.push(`<rect x="${blockX}" y="${blockY}" width="${blockW}" height="${blockH}" rx="8" fill="#FF5C39" opacity="0.12" />`);

  // Grid lines
  for (let i = 0; i < 4; i++) {
    const y = 60 + i * 50;
    shapes.push(`<line x1="30" y1="${y}" x2="370" y2="${y}" stroke="#F2EFE6" stroke-width="0.5" opacity="0.08" />`);
  }
  for (let i = 0; i < 5; i++) {
    const x = 50 + i * 70;
    shapes.push(`<line x1="${x}" y1="20" x2="${x}" y2="260" stroke="#F2EFE6" stroke-width="0.5" opacity="0.06" />`);
  }

  // Color swatches row
  const swatchY = 200 + (s % 40);
  const swatchColors = ["#FF5C39", "#F2EFE6", "#FFB89C", "#8A8794"];
  for (let i = 0; i < 4; i++) {
    const x = 40 + i * 50;
    shapes.push(`<rect x="${x}" y="${swatchY}" width="36" height="36" rx="6" fill="${swatchColors[i]}" opacity="${0.6 - i * 0.1}" />`);
  }

  // Cursor/pointer element
  shapes.push(`<circle cx="${200 + (s % 80)}" cy="${100 + ((s >> 4) % 60)}" r="4" fill="#FF5C39" opacity="0.8" />`);
  shapes.push(`<circle cx="${200 + (s % 80)}" cy="${100 + ((s >> 4) % 60)}" r="12" fill="none" stroke="#FF5C39" stroke-width="1" opacity="0.4" />`);

  return shapes.join("\n  ");
}

function generateEngineeringPattern(seed: number, _ctx: ProjectContext): string {
  // Engineering: code blocks, terminal window, connection nodes
  const s = seed;
  const shapes: string[] = [];

  // Terminal window
  shapes.push(`<rect x="40" y="40" width="320" height="180" rx="8" fill="#08070C" stroke="#F2EFE6" stroke-width="1" opacity="0.9" />`);

  // Terminal title bar
  shapes.push(`<rect x="40" y="40" width="320" height="24" rx="8" fill="#15111D" />`);
  shapes.push(`<circle cx="56" cy="52" r="4" fill="#E5484D" opacity="0.6" />`);
  shapes.push(`<circle cx="70" cy="52" r="4" fill="#FFB800" opacity="0.6" />`);
  shapes.push(`<circle cx="84" cy="52" r="4" fill="#2DD4BF" opacity="0.6" />`);

  // Code lines
  const codeColors = ["#FF5C39", "#F2EFE6", "#FFB89C", "#8A8794"];
  for (let i = 0; i < 7; i++) {
    const y = 80 + i * 18;
    const indent = (i + s) % 3;
    const lineW = 80 + ((s + i * 37) % 180);
    const x = 60 + indent * 16;
    shapes.push(`<rect x="${x}" y="${y}" width="${lineW}" height="4" rx="2" fill="${codeColors[i % 4]}" opacity="${0.3 + (i % 3) * 0.2}" />`);
  }

  // Prompt cursor
  const cursorY = 80 + (s % 7) * 18;
  shapes.push(`<rect x="${60}" y="${cursorY}" width="2" height="10" fill="#FF5C39" opacity="0.8" />`);

  return shapes.join("\n  ");
}

function generateFintechPattern(seed: number, _ctx: ProjectContext): string {
  // Fintech: chart line, bars, upward trend
  const s = seed;
  const shapes: string[] = [];

  // Chart background grid
  for (let i = 0; i < 5; i++) {
    const y = 40 + i * 45;
    shapes.push(`<line x1="30" y1="${y}" x2="370" y2="${y}" stroke="#F2EFE6" stroke-width="0.5" opacity="0.06" />`);
  }

  // Area chart (upward trend)
  const points = generateTrendPoints(seed, 8);
  const areaPoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const linePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  shapes.push(`<polygon points="30,250 ${areaPoints} 370,250" fill="#FF5C39" opacity="0.08" />`);
  shapes.push(`<polyline points="${linePoints}" fill="none" stroke="#FF5C39" stroke-width="2" opacity="0.7" />`);

  // Data points
  points.forEach((p) => {
    shapes.push(`<circle cx="${p.x}" cy="${p.y}" r="3" fill="#FF5C39" opacity="0.6" />`);
  });

  // Bar chart at bottom
  for (let i = 0; i < 6; i++) {
    const x = 50 + i * 55;
    const h = 20 + ((s + i * 31) % 40);
    shapes.push(`<rect x="${x}" y="${250 - h}" width="30" height="${h}" rx="2" fill="#F2EFE6" opacity="${0.08 + (i % 3) * 0.04}" />`);
  }

  // Percentage indicator
  shapes.push(`<text x="340" y="60" font-family="'JetBrains Mono', monospace" font-size="14" fill="#FF5C39" opacity="0.7" text-anchor="end">▲</text>`);

  return shapes.join("\n  ");
}

function generateHealthPattern(seed: number, _ctx: ProjectContext): string {
  // Health: heart rate line, plus sign, organic curves
  const s = seed;
  const shapes: string[] = [];

  // Heart rate / ECG line
  const ecgPath = `M 30 ${150 + (s % 20)} L 80 ${150 + (s % 20)} L 95 ${120 - (s % 30)} L 110 ${180 + (s % 20)} L 125 ${100 - (s % 20)} L 140 ${200 + (s % 10)} L 155 ${150 + (s % 20)} L 370 ${150 + (s % 20)}`;
  shapes.push(`<path d="${ecgPath}" fill="none" stroke="#FF5C39" stroke-width="2" opacity="0.7" />`);

  // Plus signs (medical cross)
  for (let i = 0; i < 3; i++) {
    const x = 60 + i * 130 + (s % 40);
    const y = 50 + ((s + i * 23) % 30);
    shapes.push(`<rect x="${x}" y="${y}" width="20" height="6" rx="2" fill="#F2EFE6" opacity="0.15" />`);
    shapes.push(`<rect x="${x + 7}" y="${y - 7}" width="6" height="20" rx="2" fill="#F2EFE6" opacity="0.15" />`);
  }

  // Soft circle (care/wellness)
  shapes.push(`<circle cx="${200 + (s % 60)}" cy="${100 + ((s >> 3) % 40)}" r="30" fill="none" stroke="#FF5C39" stroke-width="1" opacity="0.2" />`);
  shapes.push(`<circle cx="${200 + (s % 60)}" cy="${100 + ((s >> 3) % 40)}" r="45" fill="none" stroke="#FF5C39" stroke-width="0.5" opacity="0.1" />`);

  return shapes.join("\n  ");
}

function generateEducationPattern(seed: number, _ctx: ProjectContext): string {
  // Education: book/notebook, lines of text, graduation cap shape
  const s = seed;
  const shapes: string[] = [];

  // Open book shape
  shapes.push(`<path d="M 60 80 Q 200 60 340 80 L 340 220 Q 200 200 60 220 Z" fill="#FF5C39" opacity="0.06" />`);
  shapes.push(`<line x1="200" y1="65" x2="200" y2="215" stroke="#FF5C39" stroke-width="1" opacity="0.2" />`);

  // Text lines (left page)
  for (let i = 0; i < 5; i++) {
    const y = 100 + i * 22;
    const w = 90 + ((s + i * 17) % 40);
    shapes.push(`<rect x="80" y="${y}" width="${w}" height="3" rx="1.5" fill="#F2EFE6" opacity="${0.15 + (i % 3) * 0.05}" />`);
  }

  // Text lines (right page)
  for (let i = 0; i < 5; i++) {
    const y = 100 + i * 22;
    const w = 90 + ((s + i * 23) % 40);
    shapes.push(`<rect x="${320 - w}" y="${y}" width="${w}" height="3" rx="1.5" fill="#F2EFE6" opacity="${0.15 + (i % 3) * 0.05}" />`);
  }

  // Highlight marker
  shapes.push(`<rect x="${80 + (s % 80)}" y="${120 + ((s >> 3) % 80)}" width="60" height="6" rx="2" fill="#FF5C39" opacity="0.25" />`);

  return shapes.join("\n  ");
}

function generateMediaPattern(seed: number, _ctx: ProjectContext): string {
  // Media: play button, waveform, film strip
  const s = seed;
  const shapes: string[] = [];

  // Waveform bars
  for (let i = 0; i < 24; i++) {
    const x = 40 + i * 13;
    const h = 20 + Math.abs(Math.sin(i * 0.5 + s)) * 60;
    const y = 150 - h / 2;
    shapes.push(`<rect x="${x}" y="${y}" width="6" height="${h}" rx="3" fill="#FF5C39" opacity="${0.3 + (i % 4) * 0.15}" />`);
  }

  // Play button circle
  shapes.push(`<circle cx="200" cy="100" r="30" fill="#08070C" stroke="#FF5C39" stroke-width="1.5" opacity="0.9" />`);
  shapes.push(`<polygon points="190,88 190,112 214,100" fill="#FF5C39" opacity="0.8" />`);

  // Film strip perforations (top and bottom)
  for (let i = 0; i < 10; i++) {
    const x = 30 + i * 36;
    shapes.push(`<rect x="${x}" y="20" width="12" height="8" rx="1" fill="#F2EFE6" opacity="0.1" />`);
    shapes.push(`<rect x="${x}" y="252" width="12" height="8" rx="1" fill="#F2EFE6" opacity="0.1" />`);
  }

  return shapes.join("\n  ");
}

function generateCommercePattern(seed: number, _ctx: ProjectContext): string {
  // Commerce: shopping bag, product grid, price tag
  const s = seed;
  const shapes: string[] = [];

  // Product grid (3x2)
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const x = 50 + col * 100;
      const y = 40 + row * 100;
      const opacity = 0.08 + ((s + row * 3 + col) % 4) * 0.04;
      shapes.push(`<rect x="${x}" y="${y}" width="80" height="80" rx="8" fill="#FF5C39" opacity="${opacity}" />`);
      // Product "image" placeholder
      shapes.push(`<rect x="${x + 10}" y="${y + 10}" width="60" height="40" rx="4" fill="#F2EFE6" opacity="0.06" />`);
      // Price line
      shapes.push(`<rect x="${x + 10}" y="${y + 60}" width="40" height="3" rx="1.5" fill="#FF5C39" opacity="0.3" />`);
    }
  }

  // Shopping bag icon
  shapes.push(`<path d="M 180 200 L 180 240 Q 180 250 190 250 L 210 250 Q 220 250 220 240 L 220 200 Z" fill="#FF5C39" opacity="0.15" stroke="#FF5C39" stroke-width="1" opacity="0.3" />`);
  shapes.push(`<path d="M 188 200 Q 188 185 200 185 Q 212 185 212 200" fill="none" stroke="#FF5C39" stroke-width="1.5" opacity="0.4" />`);

  return shapes.join("\n  ");
}

function generateGenericPattern(seed: number, _ctx: ProjectContext): string {
  // Generic: abstract geometric composition with Atlas brand
  const s = seed;
  const shapes: string[] = [];

  // Large offset circle
  const cx = 120 + (s % 160);
  const cy = 100 + ((s >> 4) % 100);
  shapes.push(`<circle cx="${cx}" cy="${cy}" r="60" fill="#FF5C39" opacity="0.08" />`);
  shapes.push(`<circle cx="${cx}" cy="${cy}" r="40" fill="none" stroke="#FF5C39" stroke-width="1" opacity="0.2" />`);

  // Diagonal lines
  for (let i = 0; i < 5; i++) {
    const offset = i * 60 + (s % 40);
    shapes.push(`<line x1="${offset}" y1="0" x2="${offset - 100}" y2="300" stroke="#F2EFE6" stroke-width="0.5" opacity="0.05" />`);
  }

  // Small accent squares
  for (let i = 0; i < 4; i++) {
    const x = 280 + (i % 2) * 40;
    const y = 40 + Math.floor(i / 2) * 40;
    shapes.push(`<rect x="${x}" y="${y}" width="20" height="20" rx="3" fill="#FF5C39" opacity="${0.3 - i * 0.05}" />`);
  }

  // Bottom bar
  shapes.push(`<rect x="0" y="280" width="400" height="2" fill="#FF5C39" opacity="0.15" />`);

  return shapes.join("\n  ");
}

// ---------- Utilities ----------

function hashString(s: string): number {
  let hash = 0;
  for (let i = 0; i < s.length; i++) {
    const char = s.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

function generateTrendPoints(seed: number, count: number): { x: number; y: number }[] {
  const points: { x: number; y: number }[] = [];
  const startX = 30;
  const endX = 370;
  const step = (endX - startX) / (count - 1);
  let y = 200 - (seed % 40);

  for (let i = 0; i < count; i++) {
    const variance = ((seed + i * 7919) % 60) - 20;
    y = Math.max(60, Math.min(240, y - variance * 0.3));
    points.push({ x: startX + i * step, y });
  }

  return points;
}
