import { NextRequest, NextResponse } from "next/server";
import { clientIp, rateLimited } from "@/lib/analytics";
import { findApp } from "@/lib/apps";
import { countUse, PERIODS, type Period } from "@/lib/usage";

/**
 * GET /api/count: how many listen to SongYou now, for the website. The CDN keeps it for 5 minutes, and behind
 * that each server reads the database at most once per half hour, so visits cost nothing.
 */
export async function GET() {
  try {
    const { now, age } = await countUse("songyou", []);
    return NextResponse.json(
      { now, at: Date.now() - age * 1000 },
      { headers: { "Cache-Control": "public, max-age=0, s-maxage=300" } },
    );
  } catch (error) {
    console.error("use count unreadable", error);
    return new NextResponse(null, { status: 503 });
  }
}

/**
 * POST /api/count { app, count: ["now", "day", ...] }: our apps add one to their totals and get back how many listen now.
 * The address is used only in memory, to stop floods; many phones can share one, so the limit is wide.
 */
export async function POST(request: NextRequest) {
  if (rateLimited(`use:${clientIp(request.headers)}`, 120)) return new NextResponse(null, { status: 429 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  const { app: id, count } = (body ?? {}) as { app?: unknown; count?: unknown };
  const app = typeof id === "string" ? findApp(id) : undefined;
  if (!app || !Array.isArray(count) || count.length > PERIODS.length) return new NextResponse(null, { status: 400 });
  const periods = PERIODS.filter((p) => count.includes(p)) as Period[];
  // An empty list only asks for the number.
  if (periods.length !== count.length) return new NextResponse(null, { status: 400 });
  try {
    const { now, age } = await countUse(app.id, periods);
    // What the app shows on its Home.
    return NextResponse.json({ now, age }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("use count failed", error);
    return new NextResponse(null, { status: 503 });
  }
}
