import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { PortfolioProject, CustomSection } from "@/lib/atlas/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function slugify(s: string): string {
  return (s || "portfolio")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
}

function generateUniqueSlug(base: string): string {
  // Append a short random suffix to avoid collisions
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base || "portfolio"}-${suffix}`;
}

export async function POST(req: NextRequest) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json({ error: "Portfolio id required" }, { status: 400 });
    }

    const portfolio = await db.portfolio.findUnique({ where: { id } });
    if (!portfolio) {
      return NextResponse.json({ error: "Portfolio not found" }, { status: 404 });
    }

    // Already published? Return existing slug
    if (portfolio.publishedSlug) {
      return NextResponse.json({
        slug: portfolio.publishedSlug,
        url: `atlas.so/${portfolio.publishedSlug}`,
        publishedAt: portfolio.publishedAt,
        alreadyPublished: true,
      });
    }

    // Generate slug from headline or title
    const baseSlug = slugify(portfolio.heroHeadline || portfolio.title || "portfolio");
    const slug = generateUniqueSlug(baseSlug);

    const updated = await db.portfolio.update({
      where: { id },
      data: {
        publishedSlug: slug,
        publishedAt: new Date(),
      },
    });

    return NextResponse.json({
      slug: updated.publishedSlug,
      url: `atlas.so/${updated.publishedSlug}`,
      publishedAt: updated.publishedAt,
      alreadyPublished: false,
    });
  } catch (err) {
    console.error("[atlas/publish] error:", err);
    return NextResponse.json({ error: "Publish failed" }, { status: 500 });
  }
}

// GET — retrieve a published portfolio by slug (for the "view live" link)
export async function GET(req: NextRequest) {
  try {
    const slug = req.nextUrl.searchParams.get("slug");
    if (!slug) {
      return NextResponse.json({ error: "slug required" }, { status: 400 });
    }

    const portfolio = await db.portfolio.findUnique({
      where: { publishedSlug: slug },
    });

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
    console.error("[atlas/publish GET] error:", err);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}
