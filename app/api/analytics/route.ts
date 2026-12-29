import { NextRequest, NextResponse } from "next/server";
import { PUBLIC_EVENTS, clientIp, country, isBot, rateLimited, record, referrerHost, visitorId } from "@/lib/analytics";
import { publicPages } from "@/lib/config";

const PAGES = new Set(publicPages);

/** POST /api/analytics { type, path, referrer }: write-only; nothing can be read back from here. */
export async function POST(request: NextRequest) {
  const userAgent = request.headers.get("user-agent");
  const ip = clientIp(request.headers);
  if (isBot(userAgent) || rateLimited(`ev:${ip}`)) return new NextResponse(null, { status: 204 });
  if (request.headers.get("sec-fetch-site") && request.headers.get("sec-fetch-site") !== "same-origin") {
    return new NextResponse(null, { status: 403 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  const { type, path, referrer } = (body ?? {}) as { type?: unknown; path?: unknown; referrer?: unknown };
  if (typeof type !== "string" || !(PUBLIC_EVENTS as readonly string[]).includes(type)) return new NextResponse(null, { status: 400 });
  if (typeof path !== "string" || !PAGES.has(path)) return new NextResponse(null, { status: 400 });
  try {
    await record({
      type: type as (typeof PUBLIC_EVENTS)[number],
      path,
      visitor: visitorId(ip, userAgent ?? ""),
      referrer: referrerHost(typeof referrer === "string" ? referrer : null, request.headers.get("host")),
      country: country(request.headers),
    });
  } catch (error) {
    console.error("analytics failed", error);
  }
  return new NextResponse(null, { status: 204 });
}
