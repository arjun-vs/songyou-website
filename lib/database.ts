import "server-only";

/**
 * One small table of events. On the server it is Neon Postgres (DATABASE_URL);
 * on a developer's PC without DATABASE_URL it is a local PGlite file in .data/.
 */
type Row = Record<string, unknown>;
type Query = (text: string, params?: unknown[]) => Promise<Row[]>;

const SCHEMA = `
CREATE TABLE IF NOT EXISTS events (
  id BIGSERIAL PRIMARY KEY,
  type TEXT NOT NULL,
  path TEXT,
  visitor TEXT,
  referrer TEXT,
  country TEXT,
  version TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS events_type_time ON events (type, created_at);
CREATE INDEX IF NOT EXISTS events_visitor_time ON events (visitor, created_at);
-- A visitor id changes every day, so one unique_visitor row per id is one per person per day.
CREATE UNIQUE INDEX IF NOT EXISTS events_one_visit ON events (visitor) WHERE type = 'unique_visitor';
`;

let ready: Promise<Query> | null = null;

async function connect(): Promise<Query> {
  const url = process.env.DATABASE_URL;
  if (url) {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(url);
    const query: Query = async (text, params = []) => (await sql.query(text, params)) as Row[];
    for (const statement of SCHEMA.split(";").map((s) => s.trim()).filter(Boolean)) await query(statement);
    return query;
  }
  if (process.env.NODE_ENV === "production" && process.env.VERCEL) {
    throw new Error("DATABASE_URL is not set");
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const { mkdir } = await import("node:fs/promises");
  await mkdir("./.data", { recursive: true });
  const db = new PGlite("./.data/pglite");
  await db.exec(SCHEMA);
  return async (text, params = []) => (await db.query<Row>(text, params)).rows;
}

export function db(): Promise<Query> {
  if (!ready) ready = connect().catch((error) => { ready = null; throw error; });
  return ready;
}
