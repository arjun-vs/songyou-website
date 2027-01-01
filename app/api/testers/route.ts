import { NextRequest, NextResponse } from "next/server";
import { clientIp, rateLimited } from "@/lib/analytics";
import { cleanEmail, confirmJoined, signUp } from "@/lib/testers";

/** POST /api/testers, "I have joined", from the form on /mimi-focus/testers. The answer never says whether an address is known. */
export async function POST(request: NextRequest) {
  const back = (query: string) => NextResponse.redirect(new URL(`/mimi-focus/testers?${query}#form`, request.url), 303);
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return new NextResponse(null, { status: 403 });
  if (rateLimited(`tester:${clientIp(request.headers)}`, 8, 15 * 60_000)) return back("error=wait");
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  const done = "done=joined";
  // A field people can't see: only bots fill it.
  if (form.get("website")) return back(done);
  const email = cleanEmail(form.get("email"));
  if (!email) return back("error=email");
  try {
    if (form.get("consent") !== "yes") return back("error=consent");
    const name = form.get("name");
    await signUp(email, typeof name === "string" ? name.trim().slice(0, 80) : "");
    await confirmJoined(email);
  } catch (error) {
    console.error("tester sign-up failed", error);
    return back("error=server");
  }
  return back(done);
}
