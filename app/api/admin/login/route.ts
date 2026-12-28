import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, newSession, passwordMatches } from "@/lib/auth";
import { clientIp, rateLimited } from "@/lib/analytics";

export async function POST(request: NextRequest) {
  const back = (error: string) => NextResponse.redirect(new URL(`/admin?error=${error}`, request.url), 303);
  if (rateLimited(`login:${clientIp(request.headers)}`, 5, 15 * 60_000)) return back("wait");
  const form = await request.formData();
  const password = form.get("password");
  if (typeof password !== "string" || password.length > 200 || !passwordMatches(password)) return back("wrong");
  const session = newSession();
  const response = NextResponse.redirect(new URL("/admin", request.url), 303);
  response.cookies.set(ADMIN_COOKIE, session.value, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: session.maxAge,
  });
  return response;
}
