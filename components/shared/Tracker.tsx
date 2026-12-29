"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { publicPages } from "@/lib/config";

export function track(type: "page_view" | "coffee_clicked", path: string) {
  const body = JSON.stringify({ type, path, referrer: document.referrer || null });
  if (navigator.sendBeacon) navigator.sendBeacon("/api/analytics", new Blob([body], { type: "application/json" }));
  else fetch("/api/analytics", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true }).catch(() => {});
}

/** Counts one page view per page the visitor opens. No cookies, nothing about the visitor is kept in the browser. */
export default function Tracker() {
  const path = usePathname();
  useEffect(() => {
    if (publicPages.includes(path)) track("page_view", path);
  }, [path]);
  return null;
}
