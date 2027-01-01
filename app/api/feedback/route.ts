import { NextRequest, NextResponse } from "next/server";
import { clientIp, rateLimited } from "@/lib/analytics";
import { addToSheet, readAnswer } from "@/lib/feedback";

/**
 * POST /api/feedback { app, survey, rating, best: [] }: one listener's answer, sent when they tap Send.
 * The address is used only in memory, to stop floods.
 */
export async function POST(request: NextRequest) {
  if (rateLimited(`vote:${clientIp(request.headers)}`, 20)) return new NextResponse(null, { status: 429 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  const row = readAnswer(body);
  if (!row) return new NextResponse(null, { status: 400 });
  try {
    await addToSheet(row);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("feedback not saved", error);
    return new NextResponse(null, { status: 503 });
  }
}
