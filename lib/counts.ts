import "server-only";
import { db } from "./database";

/** All-time visitors and SongYou downloads for the public pages. Null when the database can't be read, so the counts just don't show. */
export async function publicCounts(): Promise<{ visitors: number; downloads: number } | null> {
  try {
    const query = await db();
    const [row] = await query(`
      SELECT
        count(*) FILTER (WHERE type = 'unique_visitor') AS visitors,
        count(*) FILTER (WHERE type = 'download_started' AND path IS DISTINCT FROM '/apps') AS downloads
      FROM events`);
    return { visitors: Number(row?.visitors ?? 0), downloads: Number(row?.downloads ?? 0) };
  } catch {
    return null;
  }
}

export function formatCount(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}
