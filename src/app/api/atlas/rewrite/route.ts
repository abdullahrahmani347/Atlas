import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Tone = "rewrite" | "shorter" | "confident" | "understated" | "punchier";

interface RewriteRequest {
  text: string;
  tone: Tone;
  context?: string; // e.g. "hero headline" / "about section" / "project outcome"
}

const TONE_INSTRUCTIONS: Record<Tone, string> = {
  rewrite:
    "Rewrite this in a fresh way. Keep the same meaning and roughly the same length. Sharpen the language. Cut any filler.",
  shorter:
    "Cut this down by ~40%. Keep every concrete detail. Remove every word that isn't earning its place.",
  confident:
    "Rewrite this to sound more confident and direct. First person. Active voice. No hedging words like 'I helped' or 'I worked on' — say what you did and what happened.",
  understated:
    "Rewrite this to sound more understated and precise. Fewer adjectives. Let the facts do the work. No buzzwords.",
  punchier:
    "Rewrite this to hit harder. Shorter sentences. Stronger verbs. One idea per sentence. End on the outcome, not the process.",
};

export async function POST(req: NextRequest) {
  try {
    const { text, tone, context } = (await req.json()) as RewriteRequest;

    if (!text || !tone) {
      return NextResponse.json(
        { error: "text and tone are required" },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    const systemPrompt = `You are Atlas, an AI portfolio copy editor. You rewrite a single piece of portfolio copy based on the user's instruction.

Rules:
- Return ONLY the rewritten text. No preamble, no quotes, no explanation.
- Keep it as a single piece of copy (headline, sentence, or short paragraph) — do not add new sections.
- Never invent fake metrics or company names. If a detail is missing, keep a clearly-marked placeholder.
- Match the register of portfolio copy: first person, specific, no corporate filler.
${context ? `- This text is from the "${context}" section. Keep it appropriate for that context.` : ""}

Instruction: ${TONE_INSTRUCTIONS[tone]}`;

    const completion = await zai.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: text },
      ],
      thinking: { type: "disabled" },
      temperature: 0.7,
      max_tokens: 400,
    });

    const rewritten =
      completion.choices?.[0]?.message?.content?.trim() ?? text;

    return NextResponse.json({ text: rewritten });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[atlas/rewrite] error:", message);
    return NextResponse.json(
      { error: "Rewrite failed", detail: message, text: null },
      { status: 200 }
    );
  }
}
