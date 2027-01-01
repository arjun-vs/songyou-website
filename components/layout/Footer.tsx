import Link from "next/link";
import { nav, site } from "@/lib/config";
import { JoinTelegram } from "@/components/community/JoinTelegram";
import { Wordmark } from "@/components/shared/Wordmark";

export default function Footer() {
  const links = [
    ...nav,
    { href: "/about#privacy", label: "Privacy" },
    { href: "/about#terms", label: "Terms" },
    { href: "/about#disclaimer", label: "Disclaimer" },
    { href: "/#treat", label: "Treat us to a chaya" },
    { href: `mailto:${site.contactEmail}`, label: "Contact" },
  ];
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[76rem] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1fr_1.4fr]">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{site.tagline}, made with love</p>
        </div>
        <div className="flex flex-col items-start gap-6 md:items-end">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-muted md:justify-end">
            {links.map((l) => (
              <li key={l.label}>
                {l.href.startsWith("mailto:") ? <a href={l.href} className="hover:text-lime">{l.label}</a> : <Link href={l.href} className="hover:text-lime">{l.label}</Link>}
              </li>
            ))}
            <li><JoinTelegram className="hover:text-lime">Telegram group</JoinTelegram></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-line px-5 py-6 text-center text-xs text-muted">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
