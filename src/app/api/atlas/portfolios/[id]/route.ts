import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { PortfolioProject, CustomSection } from "@/lib/atlas/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const portfolio = await db.portfolio.findUnique({ where: { id } });
    if (!portfolio) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({
      portfolio: {
        ...portfolio,
        projects: JSON.parse(portfolio.projects) as PortfolioProject[],
        skills: JSON.parse(portfolio.skills) as string[],
        sections: JSON.parse(portfolio.sections) as CustomSection[],
      },
    });
  } catch (err) {
    console.error("[atlas/portfolios/[id] GET] error:", err);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const existing = await db.portfolio.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const updated = await db.portfolio.update({
      where: { id },
      data: {
        title: body.title !== undefined ? body.title : existing.title,
        heroHeadline: body.heroHeadline !== undefined ? body.heroHeadline : existing.heroHeadline,
        heroSubhead: body.heroSubhead !== undefined ? body.heroSubhead : existing.heroSubhead,
        about: body.about !== undefined ? body.about : existing.about,
        aboutLong: body.aboutLong !== undefined ? body.aboutLong : existing.aboutLong,
        philosophy: body.philosophy !== undefined ? body.philosophy : existing.philosophy,
        process: body.process !== undefined ? body.process : existing.process,
        projects: body.projects !== undefined ? JSON.stringify(body.projects) : existing.projects,
        skills: body.skills !== undefined ? JSON.stringify(body.skills) : existing.skills,
        sections: body.sections !== undefined ? JSON.stringify(body.sections) : existing.sections,
        cta: body.cta !== undefined ? body.cta : existing.cta,
        email: body.email !== undefined ? body.email : existing.email,
        location: body.location !== undefined ? body.location : existing.location,
        availability: body.availability !== undefined ? body.availability : existing.availability,
        template: body.template !== undefined ? body.template : existing.template,
        theme: body.theme !== undefined ? body.theme : existing.theme,
        dark: body.dark !== undefined ? body.dark : existing.dark,
        radius: body.radius !== undefined ? body.radius : existing.radius,
        fontSize: body.fontSize !== undefined ? body.fontSize : existing.fontSize,
        tone: body.tone !== undefined ? body.tone : existing.tone,
        publishedSlug: body.publishedSlug !== undefined ? body.publishedSlug : existing.publishedSlug,
      },
    });

    return NextResponse.json({
      portfolio: {
        ...updated,
        projects: JSON.parse(updated.projects),
        skills: JSON.parse(updated.skills),
        sections: JSON.parse(updated.sections),
      },
    });
  } catch (err) {
    console.error("[atlas/portfolios/[id] PATCH] error:", err);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await db.portfolio.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[atlas/portfolios/[id] DELETE] error:", err);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
