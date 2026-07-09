import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { PortfolioProject } from "@/lib/atlas/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const portfolios = await db.portfolio.findMany({
      orderBy: { updatedAt: "desc" },
    });
    // Deserialize JSON fields
    const parsed = portfolios.map((p) => ({
      ...p,
      projects: JSON.parse(p.projects) as PortfolioProject[],
      skills: JSON.parse(p.skills) as string[],
    }));
    return NextResponse.json({ portfolios: parsed });
  } catch (err) {
    console.error("[atlas/portfolios GET] error:", err);
    return NextResponse.json({ portfolios: [] }, { status: 200 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const created = await db.portfolio.create({
      data: {
        title: body.title ?? "Untitled portfolio",
        heroHeadline: body.heroHeadline ?? "",
        heroSubhead: body.heroSubhead ?? "",
        about: body.about ?? "",
        projects: JSON.stringify(body.projects ?? []),
        skills: JSON.stringify(body.skills ?? []),
        cta: body.cta ?? "",
        template: body.template ?? "editorial",
        theme: body.theme ?? "vermillion",
        dark: body.dark ?? true,
        radius: body.radius ?? 8,
        fontSize: body.fontSize ?? 16,
      },
    });

    return NextResponse.json({
      portfolio: {
        ...created,
        projects: JSON.parse(created.projects),
        skills: JSON.parse(created.skills),
      },
    });
  } catch (err) {
    console.error("[atlas/portfolios POST] error:", err);
    return NextResponse.json(
      { error: "Failed to create portfolio" },
      { status: 500 }
    );
  }
}
