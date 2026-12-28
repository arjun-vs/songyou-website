import "server-only";
import { createHash, createHmac } from "node:crypto";
import { db } from "./database";

export const PUBLIC_EVENTS = ["page_view", "coffee_clicked"] as const;
export type EventType = "page_view" | "unique_visitor" | "download_started" | "download_completed" | "coffee_clicked";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pingdom|monitor|curl|wget|python|httpclient|axios|node-fetch/i;

export function isBot(userAgent: string | null) {
  return !userAgent || BOT.test(userAgent);
}

/**
 * An anonymous id for one visitor on one day: a hash of the address and browser with a secret that
 * changes every day. The address itself is never stored, and ids can't be linked across days.
 */
export function visitorId(ip: string, userAgent: string) {
  const day = new Date().toISOString().slice(0, 10);
  const salt = createHmac("sha256", process.env.ANALYTICS_SECRET || "songyou-local-dev").update(day).digest("hex");
  return createHash("sha256").update(`${salt}|${ip}|${userAgent}`).digest("hex").slice(0, 24);
}

export function clientIp(headers: Headers) {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "0.0.0.0";
}

/** Only the site a visitor came from, never the full link. */
export function referrerHost(referrer: string | null, ownHost: string | null) {
  if (!referrer) return null;
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    return host && host !== ownHost?.replace(/^www\./, "").split(":")[0] ? host.slice(0, 100) : null;
  } catch {
    return null;
  }
}

/** Country code from the host's edge (Vercel sets it); nothing more precise. */
export function country(headers: Headers) {
  const code = headers.get("x-vercel-ip-country");
  return code && /^[A-Z]{2}$/.test(code) ? code : null;
}

export async function record(event: {
  type: EventType;
  path?: string | null;
  visitor?: string | null;
  referrer?: string | null;
  country?: string | null;
  version?: string | null;
}) {
  const query = await db();
  if (event.type === "page_view" && event.visitor) {
    // The visitor id changes daily; the unique index keeps one row per id even when pages load at once.
    await query(
      "INSERT INTO events (type, path, visitor, referrer, country) VALUES ('unique_visitor', $1, $2, $3, $4) ON CONFLICT (visitor) WHERE type = 'unique_visitor' DO NOTHING",
      [event.path ?? null, event.visitor, event.referrer ?? null, event.country ?? null],
    );
  }
  await query("INSERT INTO events (type, path, visitor, referrer, country, version) VALUES ($1, $2, $3, $4, $5, $6)", [
    event.type, event.path ?? null, event.visitor ?? null, event.referrer ?? null, event.country ?? null, event.version ?? null,
  ]);
}

/** A simple per-instance limit: enough to stop one client from flooding the table. */
const hits = new Map<string, { count: number; until: number }>();
export function rateLimited(key: string, limit = 60, windowMs = 60_000) {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.until < now) {
    if (hits.size > 5000) hits.clear();
    hits.set(key, { count: 1, until: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}
