"use client";
import { Check, Copy, X } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import QRCode from "qrcode";
import { useRef, useState } from "react";
import { track } from "@/components/shared/Tracker";
import { publicPages, site, upiLink } from "@/lib/config";

/** What a visitor can treat us to. The more generous, the brighter Mimi glows. */
const treats = [
  { id: "chaya", name: "Chaya", amount: 20, says: "A hot chaya. Mimi's little light just came on." },
  { id: "coffee", name: "Coffee", amount: 50, says: "A strong coffee. That's one late-night bug fixed." },
  { id: "snack", name: "Chaya and parippuvada", amount: 100, says: "Chaya with parippuvada! Mimi is glowing." },
  { id: "any", name: "You choose", amount: null, says: "Any amount you like. Type it in your UPI app." },
];

/** Fireflies that join Mimi, one more group for each step up. */
const fireflies = [["14%", "30%", "0s"], ["84%", "22%", "-2s"], ["8%", "66%", "-4s"], ["92%", "58%", "-1s"], ["26%", "10%", "-3s"], ["72%", "84%", "-5s"]];

/**
 * The one place that asks for support. It pays over UPI: on a phone it opens the visitor's UPI app
 * with the amount filled in, elsewhere it shows a code to scan. The site never sees the payment,
 * so it never claims one arrived.
 */
export function Treat({ className = "" }: { className?: string }) {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [picked, setPicked] = useState(0);
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState(false);
  const treat = treats[picked];
  const glow = Math.min(picked + 1, 3);
  const price = treat.amount ? `₹${treat.amount}` : "any amount";

  async function pay() {
    const link = upiLink(treat.amount);
    track("coffee_clicked", publicPages.includes(path) ? path : "/");
    setQr(await QRCode.toString(link, { type: "svg", margin: 1, color: { dark: "#0B0A0F", light: "#F5F3F7" } }).catch(() => ""));
    dialog.current?.showModal();
    if (/Android|iPhone|iPad/i.test(navigator.userAgent)) window.location.href = link;
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.support.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // The ID stays on screen to be typed.
    }
  }

  return (
    <div id="treat" className={`grid scroll-mt-28 items-center gap-8 overflow-hidden rounded-3xl border border-line bg-[#12161F] p-7 sm:p-10 md:grid-cols-[260px_1fr] md:gap-14 ${className}`}>
      <div aria-hidden className="relative mx-auto h-44 w-full max-w-[260px] md:h-60">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgba(215,244,91,0.5),transparent)] transition-[opacity,scale] duration-700 motion-reduce:transition-none" style={{ opacity: glow * 0.3, scale: 0.7 + glow * 0.12 }} />
        {fireflies.map(([left, top, delay], i) => (
          <span key={left} className="absolute transition-opacity duration-700" style={{ left, top, opacity: i < glow * 2 ? 1 : 0 }}>
            <span className="firefly block" style={{ animationDelay: delay }} />
          </span>
        ))}
        <Image src={glow > 1 ? "/apps/mimi-happy.svg" : "/apps/mimi.svg"} alt="" width={150} height={150} className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 md:h-[150px] md:w-[150px]" />
      </div>

      <div>
        <h2 className="text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">Did our app make your day better? Treat us to a chaya</h2>
        <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted">The apps are free and stay free, whether you treat us or not.</p>
        <fieldset className="mt-6">
          <legend className="sr-only">Choose a treat</legend>
          <div className="flex flex-wrap gap-2.5">
            {treats.map((t, i) => (
              <label key={t.id} className="cursor-pointer">
                <input type="radio" name="treat" value={t.id} checked={picked === i} onChange={() => setPicked(i)} className="peer sr-only" />
                <span className="flex min-h-12 items-center gap-2 rounded-full border border-line px-5 text-[15px] font-semibold transition-colors hover:border-lime/40 peer-checked:border-lime peer-checked:bg-lime/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime">
                  {t.name}{t.amount && <span className="tabular-nums text-muted">₹{t.amount}</span>}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <p aria-live="polite" className="mt-4 min-h-12 text-[15px] text-muted sm:min-h-6">{treat.says}</p>
        <button type="button" onClick={pay} className="mt-4 inline-flex min-h-12 items-center rounded-full bg-lime px-6 py-3 text-[15px] font-bold text-ink transition-[background-color,transform] duration-150 hover:bg-[#e4fb7a] active:scale-[0.97]">
          Treat us with {price}
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-label="Pay with UPI"
        className="m-auto w-[min(92vw,380px)] rounded-3xl border border-line bg-surface p-0 text-text backdrop:bg-black/70"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <div className="p-7 text-center">
          <button type="button" onClick={() => dialog.current?.close()} className="absolute right-4 top-4 rounded-full p-2 text-muted hover:text-text" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
          <h3 className="px-6 text-xl font-extrabold">{treat.amount ? `${treat.name}, ₹${treat.amount}` : "Any amount you like"}</h3>
          <p className="mt-2 text-sm text-muted">Scan with any UPI app, or pay to the UPI ID below.</p>
          {qr && <div className="mx-auto mt-5 w-48 overflow-hidden rounded-2xl" dangerouslySetInnerHTML={{ __html: qr }} aria-label="UPI QR code" role="img" />}
          <button type="button" onClick={copy} className="mt-5 inline-flex items-center gap-2 rounded-full bg-raised px-4 py-2 font-mono text-sm hover:text-lime">
            {site.support.upiId}
            {copied ? <Check className="h-4 w-4 text-lime" aria-label="Copied" /> : <Copy className="h-4 w-4" aria-label="Copy" />}
          </button>
          <p className="mt-4 text-xs text-muted">UPI works with Indian bank accounts. Thank you, truly.</p>
        </div>
      </dialog>
    </div>
  );
}
