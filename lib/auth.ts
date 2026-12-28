import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "songyou_admin";
const HOURS = 12;

function secret() {
  const value = process.env.ADMIN_SECRET;
  if (!value || value.length < 24) throw new Error("ADMIN_SECRET must be set to at least 24 characters");
  return value;
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

function same(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function passwordMatches(input: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || expected.length < 12) return false;
  return same(sign(`pw:${input}`), sign(`pw:${expected}`));
}

export function newSession() {
  const expires = Date.now() + HOURS * 3_600_000;
  return { value: `${expires}.${sign(`session:${expires}`)}`, maxAge: HOURS * 3600 };
}

export async function isAdmin() {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  try {
    return same(signature, sign(`session:${expires}`));
  } catch {
    return false;
  }
}
