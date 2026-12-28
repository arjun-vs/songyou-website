"use client";
import { Coffee, Copy, Check, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { site, upiLink } from "@/lib/config";
import { track } from "./Tracker";

/**
 * Support SongYou over UPI, like the app's own button. On a phone it opens the visitor's UPI app;
 * elsewhere it shows the UPI ID and a code to scan. No payment is handled by the site.
 */
export function CoffeeButton({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    QRCode.toString(upiLink(), { type: "svg", margin: 1, color: { dark: "#0B0A0F", light: "#F5F3F7" } }).then(setQr).catch(() => {});
  }, []);

  function open() {
    track("coffee_clicked", ["/", "/download", "/about"].includes(path) ? path : "/");
    if (/Android|iPhone|iPad/i.test(navigator.userAgent)) window.location.href = upiLink();
    dialog.current?.showModal();
  }

  async function copy() {
    await navigator.clipboard.writeText(site.support.upiId).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        className={`inline-flex items-center justify-center gap-2 rounded-full font-bold transition duration-200 hover:-translate-y-0.5 active:scale-[0.97] ${
          compact ? "px-4 py-2 text-sm text-text hover:text-lime" : "min-h-12 border border-lime/40 px-6 py-3 text-[15px] text-lime hover:bg-lime/10"
        } ${className}`}
      >
        <Coffee className="h-4 w-4" aria-hidden />
        {compact ? "Buy me a coffee" : "Buy Me a Coffee ☕"}
      </button>
      <dialog
        ref={dialog}
        className="m-auto w-[min(92vw,380px)] rounded-3xl border border-line bg-surface p-0 text-text backdrop:bg-black/70"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <div className="p-7 text-center">
          <button type="button" onClick={() => dialog.current?.close()} className="absolute right-4 top-4 rounded-full p-2 text-muted hover:text-text" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
          <h3 className="text-xl font-extrabold">Support SongYou</h3>
          <p className="mt-2 text-sm text-muted">Scan with any UPI app, or pay to the UPI ID below. Any amount helps.</p>
          {qr && <div className="mx-auto mt-5 w-48 overflow-hidden rounded-2xl" dangerouslySetInnerHTML={{ __html: qr }} aria-label="UPI QR code" role="img" />}
          <p className="mt-5 text-xs uppercase tracking-[0.18em] text-muted">{site.support.payeeName}</p>
          <button type="button" onClick={copy} className="mt-2 inline-flex items-center gap-2 rounded-full bg-raised px-4 py-2 font-mono text-sm hover:text-lime">
            {site.support.upiId}
            {copied ? <Check className="h-4 w-4 text-lime" /> : <Copy className="h-4 w-4" />}
          </button>
          <p className="mt-4 text-xs text-muted">UPI works with Indian bank accounts.</p>
        </div>
      </dialog>
    </>
  );
}
