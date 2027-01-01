import "server-only";

/**
 * Answers to the one question our apps ask after a big update. They go straight on into our Google Sheet as one row:
 * the day and the ticked answers. Nothing is kept here, and there is no id, address, device or version in it.
 * The words are the same in the app (SongYouSurvey.kt), and the sheet's Summary counts exactly these.
 */
const SURVEYS = {
  "new-year-2027": {
    app: "songyou",
    rating: { loved: "Love it", okay: "It's okay", no: "Not for me" },
    best: { gifts: "New Year gifts", moods: "My Mix and moods", languages: "Choosing the language", simple: "Simple look", small: "The smaller size" },
  },
} as const;

type Row = { rating: string; best: string };

/** The checked answer in the sheet's words, or null when the message is not one of our apps' answers. */
export function readAnswer(body: unknown): Row | null {
  const { app, survey, rating, best } = (body ?? {}) as Record<string, unknown>;
  if (typeof survey !== "string" || !Object.hasOwn(SURVEYS, survey)) return null;
  const asked = SURVEYS[survey as keyof typeof SURVEYS];
  const ratings: Record<string, string> = asked.rating;
  const bests: Record<string, string> = asked.best;
  if (app !== asked.app || typeof rating !== "string" || !Object.hasOwn(ratings, rating)) return null;
  if (!Array.isArray(best) || new Set(best).size !== best.length) return null;
  if (!best.every((b) => typeof b === "string" && Object.hasOwn(bests, b))) return null;
  return { rating: ratings[rating], best: best.map((b) => bests[b]).join(", ") };
}

/** FEEDBACK_SHEET_URL is the address of the script inside the sheet. Who has it can add rows, so it stays on the server. */
export async function addToSheet(row: Row) {
  const url = process.env.FEEDBACK_SHEET_URL;
  if (!url) throw new Error("FEEDBACK_SHEET_URL is not set");
  const answer = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(row),
    cache: "no-store",
    signal: AbortSignal.timeout(12_000),
  });
  // Google answers 200 with a page of its own when the script fails, so the script's own word counts.
  const text = await answer.text();
  if (!answer.ok || text.trim() !== "saved") throw new Error(`the sheet answered ${answer.status}`);
}
