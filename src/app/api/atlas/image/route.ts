import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120; // Allow up to 2 minutes for image generation

interface ImageRequest {
  prompt: string;
}

/**
 * Generates an abstract thumbnail for a portfolio project.
 * Returns base64 PNG data URI.
 * Note: This can take 30-60 seconds — the AI image model is slow.
 */
export async function POST(req: NextRequest) {
  try {
    const { prompt } = (await req.json()) as ImageRequest;

    if (!prompt) {
      return NextResponse.json(
        { error: "prompt is required" },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    // Force an abstract, branded aesthetic so all thumbnails feel cohesive
    const fullPrompt = `Abstract editorial thumbnail illustration for a portfolio project about: ${prompt}. Minimal, geometric, single accent color on dark background, no text, no logos, sophisticated, magazine-style. 4:3 aspect ratio composition.`;

    const response = await zai.images.generations.create({
      prompt: fullPrompt,
      size: "1024x1024",
    });

    const base64 = response.data?.[0]?.base64;

    if (!base64) {
      return NextResponse.json(
        { error: "No image data returned", detail: "The model returned an empty response." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      dataUri: `data:image/png;base64,${base64}`,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[atlas/image] error:", message);
    return NextResponse.json(
      { error: "Image generation failed", detail: message },
      { status: 500 }
    );
  }
}
