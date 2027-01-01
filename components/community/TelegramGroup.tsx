import { Send } from "lucide-react";
import { JoinTelegram } from "@/components/community/JoinTelegram";

/** The invitation to the Telegram group, as a section of its own. */
export function TelegramGroup({ text }: { text: string }) {
  return (
    <section id="telegram" aria-labelledby="telegram-title" className="scroll-mt-24 border-t border-line px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-end gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <div>
          <h2 id="telegram-title" className="max-w-xl text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">Tell us what to build next</h2>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted">{text}</p>
        </div>
        <div className="lg:justify-self-end">
          <JoinTelegram className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 py-3 text-[15px] font-bold text-ink transition-[color,background-color,transform] duration-150 hover:bg-[#e4fb7a] active:scale-[0.97]">
            <Send className="h-4 w-4" aria-hidden /> Join the Telegram group
          </JoinTelegram>
          <p className="mt-3 text-sm text-muted">Free. Leave whenever you like.</p>
        </div>
      </div>
    </section>
  );
}
