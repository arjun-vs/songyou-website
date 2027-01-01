"use client";
import type { MouseEvent, ReactNode } from "react";
import { telegram } from "@/lib/config";

/**
 * A link to the Telegram group. On Android it opens the Telegram app itself: some networks block t.me, and the
 * browser would only show an error there. Without the app, and everywhere else, it opens the t.me page.
 */
export function JoinTelegram({ children, className }: { children: ReactNode; className?: string }) {
  const open = (e: MouseEvent) => {
    if (!/Android/i.test(navigator.userAgent)) return;
    e.preventDefault();
    window.location.href = `intent://join?invite=${telegram.invite}#Intent;scheme=tg;S.browser_fallback_url=${encodeURIComponent(telegram.url)};end`;
  };
  return <a href={telegram.url} onClick={open} rel="noopener noreferrer" className={className}>{children}</a>;
}
