import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ImportRequest {
  text: string;
}

interface ImportedPortfolio {
  heroHeadline: string;
  heroSubhead: string;
  about: string;
  projects: { name: string; role: string; outcome: string }[];
  skills: string[];
  cta: string;
}

const SYSTEM_PROMPT = `You are Atlas, an AI portfolio importer. The user will paste raw text — their LinkedIn about section, resume, CV, or a bio they wrote. Your job is to extract structured portfolio content from it.

Return your response in EXACTLY this format (no markdown, no code fences, no preamble):

HERO_HEADLINE: <one sharp sentence, max 12 words, capturing what they do>
HERO_SUBHEAD: <one supporting sentence, max 22 words>
ABOUT: <2-3 sentences, first person, specific not generic — drawn from the source text>
PROJECTS:
1. <project or role name> — <one-line role> — <one-line outcome with a number if available>
2. <project or role name> — <one-line role> — <one-line outcome>
3. <project or role name> — <one-line role> — <one-line outcome>
SKILLS: <comma-separated, max 12, ordered by strength>
CTA: <one short call-to-action>

Rules:
- Extract real information from the text. Do not invent.
- If a detail is missing, use a clearly-marked placeholder like [your strongest metric here].
- If there are fewer than 3 projects, only list what you found. Do not pad.
- If there are more than 3 strong projects, pick the 3 most impressive.
- Skills: extract from the text. If none are obvious, leave SKILLS empty.
- The hero headline should be punchy and specific, not generic.
- About should be in first person, as if the person wrote it themselves.
- Never use the word "passionate" or "results-driven". Be specific.`;

export async function POST(req: NextRequest) {
  try {
    const { text } = (await req.json()) as ImportRequest;

    if (!text || text.trim().length < 20) {
      return NextResponse.json(
        { error: "Please paste at least a sentence or two." },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    const completion = await zai.chat.completions.create({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: text },
      ],
      thinking: { type: "disabled" },
      temperature: 0.6,
      max_tokens: 900,
    });

    const reply =
      completion.choices?.[0]?.message?.content ??
      "I couldn't extract portfolio content from that. Try pasting more detail.";

    // Parse the structured response
    const imported = parseImported(reply);

    return NextResponse.json({ ...imported, raw: reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[atlas/import] error:", message);
    return NextResponse.json(
      {
        error: "Import failed",
        detail: message,
        heroHeadline: "",
        heroSubhead: "",
        about: "",
        projects: [],
        skills: [],
        cta: "",
      },
      { status: 200 }
    );
  }
}

function parseImported(raw: string): ImportedPortfolio {
  const out: ImportedPortfolio = {
    heroHeadline: "",
    heroSubhead: "",
    about: "",
    projects: [],
    skills: [],
    cta: "",
  };

  const get = (key: string) => {
    const re = new RegExp(`${key}:\\s*([^\\n]+(?:\\n(?!\\s*[A-Z_]+:)[^\\n]+)*)`, "i");
    const m = raw.match(re);
    return m ? m[1].trim() : "";
  };

  out.heroHeadline = get("HERO_HEADLINE");
  out.heroSubhead = get("HERO_SUBHEAD");
  out.about = get("ABOUT");
  out.cta = get("CTA");

  // Projects
  const projectsBlock = raw.match(/PROJECTS:\s*([\s\S]*?)(?=\n\s*[A-Z_]+:|$)/i);
  if (projectsBlock) {
    const lines = projectsBlock[1]
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => /^\d+\./.test(l));
    out.projects = lines
      .map((l) => {
        const body = l.replace(/^\d+\.\s*/, "");
        const parts = body.split(" — ").map((p) => p.trim());
        if (parts.length >= 3) {
          return { name: parts[0], role: parts[1], outcome: parts.slice(2).join(" — ") };
        }
        if (parts.length === 2) {
          return { name: parts[0], role: parts[1], outcome: "" };
        }
        return { name: body, role: "", outcome: "" };
      })
      .filter((p) => p.name);
  }

  // Skills
  const skillsBlock = get("SKILLS");
  if (skillsBlock) {
    out.skills = skillsBlock
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  return out;
}
