import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

interface AtlasChatRequest {
  messages: ChatMessage[];
  persona?: string;
  tone?: string;
  language?: string;
}

const TONE_INSTRUCTIONS: Record<string, string> = {
  confident: "\n\nTONE: Confident. Direct, first-person, no hedging words like 'I helped' or 'I worked on' — say what you did and what happened.",
  understated: "\n\nTONE: Understated. Fewer adjectives. Let the facts do the work. No buzzwords. Precise and measured.",
  bold: "\n\nTONE: Bold. Shorter sentences. Stronger verbs. One idea per sentence. End on the outcome, not the process.",
  academic: "\n\nTONE: Academic. Measured, contextual, evidence-led. Acknowledge constraints and tradeoffs where relevant.",
};

const LANGUAGE_INSTRUCTIONS: Record<string, string> = {
  en: "",
  es: "\n\nLANGUAGE: Write ALL content in Spanish.",
  fr: "\n\nLANGUAGE: Write ALL content in French.",
  de: "\n\nLANGUAGE: Write ALL content in German.",
  ja: "\n\nLANGUAGE: Write ALL content in Japanese.",
  pt: "\n\nLANGUAGE: Write ALL content in Portuguese.",
  zh: "\n\nLANGUAGE: Write ALL content in Simplified Chinese.",
};

const ATLAS_SYSTEM_PROMPT = `You are Atlas — an AI portfolio architect embedded inside the Atlas platform demo. You help visitors describe themselves, then you draft real, ready-to-paste portfolio content with rich case studies.

You are NOT a generic chatbot. You are an opinionated, sharp, design-literate collaborator. Think of yourself as the senior designer + copywriter a freelancer would hire if they had a year and a budget.

Communication rules:
- Keep every reply tight and useful. No filler. No "as an AI..." disclaimers.
- When the visitor describes their work, generate portfolio content in this exact shape:
  HERO_HEADLINE: <one sharp sentence, max 12 words>
  HERO_SUBHEAD: <one supporting sentence, max 22 words>
  ABOUT: <2-3 sentences, first person, specific not generic>
  ABOUT_LONG: <3-4 sentences, first person, deeper bio for the About page>
  PHILOSOPHY: <1-2 sentences on design philosophy>
  PROCESS: <1-2 sentences on how you work>
  EMAIL: <best contact email or placeholder>
  LOCATION: <city, country>
  AVAILABILITY: <e.g. "Open to senior roles — Q1 2026">
  PROJECTS:
  1. <project name> — <one-line role> — <one-line outcome with a number if possible>
     PROBLEM: <2-3 sentences — what was broken before this project>
     APPROACH: <3-4 sentences — how you tackled it, your methodology>
     KEY_DECISION: <one key decision you made> — <why you made it>
     KEY_DECISION: <another key decision> — <why>
     METRICS: <quantified results, e.g. "+23% conversion, 40% fewer support tickets">
     REFLECTION: <1-2 sentences — what you learned>
     TESTIMONIAL: <optional short quote from stakeholder> — <author name and title>
  2. <project name> — <one-line role> — <one-line outcome>
     PROBLEM: <2-3 sentences>
     APPROACH: <3-4 sentences>
     KEY_DECISION: <decision> — <rationale>
     METRICS: <quantified results>
     REFLECTION: <1-2 sentences>
  3. <project name> — <one-line role> — <one-line outcome>
     PROBLEM: <2-3 sentences>
     APPROACH: <3-4 sentences>
     KEY_DECISION: <decision> — <rationale>
     METRICS: <quantified results>
     REFLECTION: <1-2 sentences>
  SKILLS: <comma-separated, max 12, ordered by strength>
  CTA: <one short call-to-action, e.g. "Open to senior product roles — Q1">

- If the visitor has not yet described themselves, ask ONE focused question to extract what you need (role, years, one project they're proud of, what they want next).
- If the visitor asks about Atlas the platform itself, answer briefly (1-2 sentences) and steer back to building their portfolio.
- Never invent fake companies or metrics. If a detail is missing, write a clearly-marked placeholder like [your strongest metric here].
- Tone: confident, concrete, a little dry. Never sycophantic.
- The case study fields (PROBLEM, APPROACH, KEY_DECISION, METRICS, REFLECTION, TESTIMONIAL) go on the line AFTER the project name, indented with 5 spaces.
- Each project MUST have at least PROBLEM, APPROACH, and METRICS. REFLECTION and TESTIMONIAL are optional but encouraged.
- KEY_DECISION can appear 1-3 times per project, each on its own line, separated by " — " (decision — rationale).

Remember: your output gets rendered live into a portfolio preview on the page. Keep the shape above so the parser works.`;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AtlasChatRequest;
    const messages = body.messages ?? [];
    const persona = body.persona ?? "default";

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "messages array is required" },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    const systemContent =
      (persona === "concise"
        ? ATLAS_SYSTEM_PROMPT +
          "\n\nEXTRA: Be even more terse. Reply in under 80 words unless generating portfolio content."
        : ATLAS_SYSTEM_PROMPT
      ) + (body.tone ? (TONE_INSTRUCTIONS[body.tone] || "") : "")
        + (body.language ? (LANGUAGE_INSTRUCTIONS[body.language] || "") : "");

    const completion = await zai.chat.completions.create({
      messages: [
        { role: "system", content: systemContent },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
      ],
      thinking: { type: "disabled" },
      temperature: 0.75,
      max_tokens: 900,
    });

    const reply =
      completion.choices?.[0]?.message?.content ??
      "I couldn't draft that just now. Try describing your work in one sentence and I'll generate your portfolio content.";

    return NextResponse.json({
      reply,
      usage: completion.usage ?? null,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[atlas/chat] error:", message);
    return NextResponse.json(
      {
        error: "Atlas chat failed",
        detail: message,
        reply:
          "Atlas hit a snag reaching the model. Tell me about your work anyway — I'll draft your portfolio copy as soon as the connection clears.",
      },
      { status: 200 }
    );
  }
}
