import "server-only";
import { db } from "./database";

/** Until Lumo Labs got its own home page, "/" and "/download" were SongYou's pages. */
const LUMO_HOME_SINCE = "2026-12-29T13:06:00+05:30";

/**
 * All-time visitors of an app's page, and how many of them downloaded it. Updates made inside the app also pass
 * /api/download, but never open the page, so they are left out, and so are repeated taps. Null when the database
 * can't be read, so the counts just don't show.
 */
export async function appCounts(app: { id: string; page: string }): Promise<{ visitors: number; downloads: number } | null> {
  // Every other app's downloads are saved as "<app id> <version>"; SongYou's are the version alone.
  const songyou = app.id === "songyou";
  try {
    const query = await db();
    const [row] = await query(
      `WITH people AS (
        SELECT DISTINCT visitor FROM events
        WHERE visitor IS NOT NULL AND type = 'page_view'
          AND (path = $1${songyou ? ` OR path = '/download' OR (path = '/' AND created_at < '${LUMO_HOME_SINCE}')` : ""})
      )
      SELECT
        (SELECT count(*) FROM people) AS visitors,
        (SELECT count(DISTINCT visitor) FROM events
          WHERE type = 'download_started' AND ${songyou ? "version NOT LIKE '% %'" : "version LIKE $2 || ' %'"}
            AND visitor IN (SELECT visitor FROM people)) AS downloads`,
      songyou ? [app.page] : [app.page, app.id],
    );
    return { visitors: Number(row?.visitors ?? 0), downloads: Number(row?.downloads ?? 0) };
  } catch {
    return null;
  }
}

export function formatCount(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}
