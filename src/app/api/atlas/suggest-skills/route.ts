import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    if (!text || text.trim().length < 5) {
      return NextResponse.json({ skills: [] });
    }

    const zai = await ZAI.create();

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You suggest skills for a portfolio. The user describes a project. Reply with exactly 3 skills, comma-separated, no other text. Each skill should be 1-2 words, specific to the project described.",
        },
        { role: "user", content: text },
      ],
      thinking: { type: "disabled" },
      temperature: 0.6,
      max_tokens: 50,
    });

    const reply = completion.choices?.[0]?.message?.content ?? "";
    const skills = reply
      .split(",")
      .map((s: string) => s.trim())
      .filter((s: string) => s.length > 0 && s.length < 30)
      .slice(0, 3);

    return NextResponse.json({ skills });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[atlas/suggest-skills] error:", message);
    return NextResponse.json({ skills: [] });
  }
}
