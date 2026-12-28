import { NextResponse } from "next/server";
import { releases } from "@/lib/releases";

/** Public release information, the same the Download page shows. */
export function GET() {
  return NextResponse.json({ latest: releases[0] ?? null, releases });
}
