import { NextRequest, NextResponse } from "next/server";
import { clientIp, rateLimited } from "@/lib/analytics";
import { findApp } from "@/lib/apps";
import { countUse, loadUse, PERIODS, type Period } from "@/lib/usage";

/**
 * GET /api/count: SongYou's totals for the website. Kept by the CDN for half an hour, so visits don't wake the
 * database; and kept here as well, so an address with extras (?x=1), which the CDN has not seen, doesn't either.
 */
const HALF_HOUR = 30 * 60_000;
let kept: { now: number; month: number; at: number } | null = null;

export async function GET() {
  try {
    if (!kept || Date.now() - kept.at >= HALF_HOUR) {
      const use = await loadUse("songyou");
      kept = { now: use.now, month: use.month, at: Date.now() };
    }
    return NextResponse.json(
      kept,
      { headers: { "Cache-Control": `public, max-age=0, s-maxage=${Math.max(60, Math.ceil((kept.at + HALF_HOUR - Date.now()) / 1000))}` } },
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
