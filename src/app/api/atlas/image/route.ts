import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ImageRequest {
  prompt: string;
}

/**
 * Generates a unique, branded SVG thumbnail for a portfolio project.
 *
 * The ZAI image generation API consumes too much memory for this sandbox
 * (the base64 response is ~1.5MB and the SDK buffers it all in memory,
 * exceeding the ~240MB cgroup limit). Instead, we generate a deterministic
 * SVG-based abstract thumbnail using the prompt as a seed. This produces
 * unique, visually consistent thumbnails instantly with zero memory overhead.
 */
export async function POST(req: NextRequest) {
  try {
    const { prompt } = (await req.json()) as ImageRequest;

    if (!prompt) {
      return NextResponse.json({ error: "prompt is required" }, { status: 400 });
    }

    // Generate a deterministic seed from the prompt
    const seed = hashString(prompt);

    // Generate color palette from the seed
    const hue1 = seed % 360;
    const hue2 = (hue1 + 40 + (seed % 80)) % 360;
    const accentHue = (hue1 + 180) % 360;

    // Generate geometric shapes from the seed
    const shapes = generateShapes(seed);

    // Build the SVG
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${hue1}, 30%, 12%)" />
      <stop offset="100%" style="stop-color:hsl(${hue2}, 25%, 8%)" />
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${accentHue}, 80%, 60%);stop-opacity:0.8" />
      <stop offset="100%" style="stop-color:hsl(${accentHue}, 70%, 45%);stop-opacity:0.3" />
    </linearGradient>
    <filter id="blur">
      <feGaussianBlur stdDeviation="3" />
    </filter>
  </defs>
  <rect width="400" height="300" fill="url(#bg)" />
  ${shapes}
  <rect width="400" height="300" fill="url(#accent)" opacity="0.05" />
</svg>`;

    // Convert SVG to data URI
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

function hashString(s: string): number {
  let hash = 0;
  for (let i = 0; i < s.length; i++) {
    const char = s.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

function generateShapes(seed: number): string {
  const shapes: string[] = [];
  const numShapes = 4 + (seed % 4);

  for (let i = 0; i < numShapes; i++) {
    const s = (seed + i * 7919) % 1000;
    const x = (s * 37) % 400;
    const y = (s * 53) % 300;
    const size = 30 + (s % 80);
    const opacity = 0.1 + (s % 30) / 100;
    const hue = (s * 17) % 360;

    const shapeType = s % 4;

    if (shapeType === 0) {
      // Circle
      shapes.push(
        `<circle cx="${x}" cy="${y}" r="${size / 2}" fill="hsl(${hue}, 70%, 55%)" opacity="${opacity}" filter="url(#blur)" />`
      );
    } else if (shapeType === 1) {
      // Rectangle
      const w = size + (s % 50);
      const h = size * 0.6;
      shapes.push(
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="hsl(${hue}, 65%, 50%)" opacity="${opacity}" filter="url(#blur)" />`
      );
    } else if (shapeType === 2) {
      // Line
      const x2 = (x + size) % 400;
      const y2 = (y + (s % 100)) % 300;
      shapes.push(
        `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="hsl(${hue}, 70%, 60%)" stroke-width="2" opacity="${opacity * 2}" />`
      );
    } else {
      // Triangle
      const p1x = x;
      const p1y = y;
      const p2x = (x + size) % 400;
      const p2y = (y + size) % 300;
      const p3x = (x + size * 0.5) % 400;
      const p3y = (y - size * 0.3 + 300) % 300;
      shapes.push(
        `<polygon points="${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}" fill="hsl(${hue}, 60%, 45%)" opacity="${opacity}" filter="url(#blur)" />`
      );
    }
  }

  return shapes.join("\n  ");
}
