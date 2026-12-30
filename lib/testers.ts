import "server-only";
import { db } from "./database";

/**
 * People who want to test Mimi Focus on Google Play.
 * new: signed up here. added: on the email list in Play Console. joined: accepted the invitation. left: stopped.
 */
export const STATUSES = ["new", "added", "joined", "left"] as const;
export type TesterStatus = (typeof STATUSES)[number];
export type Tester = { id: number; email: string; name: string; status: TesterStatus; signedUp: string; joined: string | null; days: number | null };

/** What Google asks of new personal accounts before an app may go public. */
export const TESTERS_NEEDED = 12;
export const DAYS_NEEDED = 14;

const TODAY = "(now() AT TIME ZONE 'Asia/Kolkata')::date";

/** Lower case, or null when it can't be an email address. The first character keeps formulas out of the CSV. */
export function cleanEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  return email.length <= 200 && /^[a-z0-9][a-z0-9._%+-]*@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(email) ? email : null;
}

/** Signing up twice changes nothing. */
export async function signUp(email: string, name: string) {
  const query = await db();
  await query("INSERT INTO testers (email, name) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING", [email, name]);
}

/** The tester says they accepted the invitation. Unknown addresses are ignored. */
export async function confirmJoined(email: string) {
  const query = await db();
  await query(`UPDATE testers SET status = 'joined', joined_on = ${TODAY} WHERE email = $1 AND status IN ('new', 'added')`, [email]);
}

export async function setStatus(id: number, status: TesterStatus) {
  const query = await db();
  // Someone who left and comes back starts at day 0 again, as at Google.
  await query(
    `UPDATE testers SET status = $2::text,
      joined_on = CASE WHEN $2::text <> 'joined' THEN NULL WHEN status = 'joined' THEN joined_on ELSE ${TODAY} END
    WHERE id = $1`,
    [id, status],
  );
}

export async function removeTester(id: number) {
  const query = await db();
  await query("DELETE FROM testers WHERE id = $1", [id]);
}

export async function loadTesters(): Promise<Tester[]> {
  const query = await db();
  const rows = await query(
    `SELECT id, email, name, status, (created_at AT TIME ZONE 'Asia/Kolkata')::date::text AS signed_up,
      joined_on::text AS joined, ${TODAY} - joined_on AS days
    FROM testers ORDER BY created_at, id`,
  );
  return rows.map((r) => ({
    id: Number(r.id),
    email: String(r.email),
    name: String(r.name),
    status: r.status as TesterStatus,
    signedUp: String(r.signed_up),
    joined: r.joined === null ? null : String(r.joined),
    days: r.days === null ? null : Number(r.days),
  }));
}

/** Days since enough testers were in at the same time, or null while there are too few. */
export function daysWithEnough(testers: Tester[]): number | null {
  const days = testers.filter((t) => t.status === "joined").map((t) => t.days ?? 0).sort((a, b) => b - a);
  return days.length >= TESTERS_NEEDED ? days[TESTERS_NEEDED - 1] : null;
}
