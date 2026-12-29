import "server-only";
import { db } from "./database";

/** All-time visitors of the site and downloads per app. Null when the database can't be read, so the counts just don't show. */
export async function publicCounts(): Promise<{ visitors: number; songyou: number; mimi: number } | null> {
  try {
    const query = await db();
    const [row] = await query(`
      SELECT
        count(*) FILTER (WHERE type = 'unique_visitor') AS visitors,
        count(*) FILTER (WHERE type = 'download_started' AND version NOT LIKE 'mimi-focus %') AS songyou,
        count(*) FILTER (WHERE type = 'download_started' AND version LIKE 'mimi-focus %') AS mimi
      FROM events`);
    return { visitors: Number(row?.visitors ?? 0), songyou: Number(row?.songyou ?? 0), mimi: Number(row?.mimi ?? 0) };
  } catch {
    return null;
  }
}

export function formatCount(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}
