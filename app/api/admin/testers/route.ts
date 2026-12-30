import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { loadTesters, removeTester, setStatus, STATUSES, type TesterStatus } from "@/lib/testers";

/** GET: the addresses for the email list in Play Console, one per line. People who left are not in it. */
export async function GET() {
  if (!(await isAdmin())) return new NextResponse(null, { status: 401 });
  const emails = (await loadTesters()).filter((t) => t.status !== "left").map((t) => t.email);
  return new NextResponse(emails.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="mimi-focus-testers.csv"',
      "Cache-Control": "no-store",
    },
  });
}

/** POST { id, status } from the dashboard. The status "delete" removes the person's data. */
export async function POST(request: NextRequest) {
  if (!(await isAdmin())) return new NextResponse(null, { status: 401 });
  const form = await request.formData();
  const id = Number(form.get("id"));
  const status = String(form.get("status"));
  if (!Number.isSafeInteger(id) || id <= 0) return new NextResponse(null, { status: 400 });
  if (status === "delete") await removeTester(id);
  else if ((STATUSES as readonly string[]).includes(status)) await setStatus(id, status as TesterStatus);
  else return new NextResponse(null, { status: 400 });
  return NextResponse.redirect(new URL("/admin#testers", request.url), 303);
}
