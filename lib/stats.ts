import "server-only";
import { db } from "./database";
import { githubDownloadCounts } from "./downloads";
import { publicPages } from "./config";

export const RANGES = { today: "Today", "7d": "Last 7 days", "30d": "Last 30 days", "90d": "Last 90 days", all: "All time" } as const;
export type Range = keyof typeof RANGES;

function since(range: Range) {
  switch (range) {
    case "today": return "date_trunc('day', now())";
    case "7d": return "now() - interval '7 days'";
    case "30d": return "now() - interval '30 days'";
    case "90d": return "now() - interval '90 days'";
    default: return "'epoch'::timestamptz";
  }
}

const n = (value: unknown) => Number(value ?? 0);

export async function loadStats(range: Range) {
  const query = await db();
  const from = since(range);
  const [totals] = await query(`
    SELECT
      count(*) FILTER (WHERE type = 'page_view' AND created_at >= ${from}) AS views,
      count(*) FILTER (WHERE type = 'unique_visitor' AND created_at >= ${from}) AS visitors,
      count(*) FILTER (WHERE type = 'download_started' AND created_at >= ${from}) AS downloads,
      count(DISTINCT visitor) FILTER (WHERE type = 'download_started' AND created_at >= ${from}) AS downloaders,
      count(*) FILTER (WHERE type = 'coffee_clicked' AND created_at >= ${from}) AS support,
      count(*) FILTER (WHERE type = 'download_started') AS downloads_all,
      count(*) FILTER (WHERE type = 'download_started' AND created_at >= date_trunc('day', now())) AS downloads_today,
      count(*) FILTER (WHERE type = 'download_started' AND created_at >= now() - interval '7 days') AS downloads_week,
      count(*) FILTER (WHERE type = 'download_started' AND created_at >= now() - interval '30 days') AS downloads_month
    FROM events`);
  const daily = await query(`
    SELECT to_char(date_trunc('day', created_at), 'YYYY-MM-DD') AS day,
      count(*) FILTER (WHERE type = 'page_view') AS views,
      count(*) FILTER (WHERE type = 'unique_visitor') AS visitors,
      count(*) FILTER (WHERE type = 'download_started') AS downloads
    FROM events WHERE created_at >= ${range === "today" ? "now() - interval '7 days'" : from}
    GROUP BY 1 ORDER BY 1`);
  const pages = await query(`SELECT path, count(*) AS views FROM events WHERE type = 'page_view' AND created_at >= ${from} GROUP BY 1 ORDER BY 2 DESC`);
  const sources = await query(`SELECT coalesce(referrer, 'Direct') AS source, count(*) AS visitors FROM events WHERE type = 'unique_visitor' AND created_at >= ${from} GROUP BY 1 ORDER BY 2 DESC LIMIT 10`);
  const countries = await query(`SELECT coalesce(country, '??') AS country, count(*) AS visitors FROM events WHERE type = 'unique_visitor' AND created_at >= ${from} GROUP BY 1 ORDER BY 2 DESC LIMIT 10`);
  const versions = await query(`SELECT version, count(*) AS downloads FROM events WHERE type = 'download_started' AND created_at >= ${from} GROUP BY 1 ORDER BY 1 DESC`);
  const github = await githubDownloadCounts();
  const visitors = n(totals?.visitors);
  return {
    views: n(totals?.views),
    visitors,
    downloads: n(totals?.downloads),
    support: n(totals?.support),
    downloadsAll: n(totals?.downloads_all),
    downloadsToday: n(totals?.downloads_today),
    downloadsWeek: n(totals?.downloads_week),
    downloadsMonth: n(totals?.downloads_month),
    conversion: visitors ? Math.min(100, (n(totals?.downloaders) / visitors) * 100) : 0,
    completed: github.ok ? Object.values(github.byVersion).reduce((a, b) => a + b, 0) : null,
    completedByVersion: github.byVersion,
    daily: daily.map((d) => ({ day: String(d.day), views: n(d.views), visitors: n(d.visitors), downloads: n(d.downloads) })),
    pages: [...publicPages, "/download"].map((path) => ({ path, views: n(pages.find((p) => p.path === path)?.views) })),
    sources: sources.map((s) => ({ source: String(s.source), visitors: n(s.visitors) })),
    countries: countries.map((c) => ({ country: String(c.country), visitors: n(c.visitors) })),
    versions: versions.map((v) => ({ version: String(v.version ?? "?"), downloads: n(v.downloads), completed: github.byVersion[String(v.version)] ?? null })),
  };
}
export type Stats = Awaited<ReturnType<typeof loadStats>>;
