import Link from "next/link";
import { site } from "@/lib/config";
import { Wordmark } from "@/components/shared/Wordmark";
import { CoffeeButton } from "@/components/shared/CoffeeButton";

export default function Footer() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/download", label: "Download" },
    { href: "/apps", label: "Our apps" },
    { href: "/about", label: "About" },
    { href: "/about#privacy", label: "Privacy Policy" },
    { href: "/about#disclaimer", label: "Disclaimer" },
    { href: `mailto:${site.contactEmail}`, label: "Contact" },
  ];
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <Wordmark size="text-[28px]" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{site.tagline} A free, personal music player for Android. Made with love from Kerala.</p>
        </div>
        <div className="flex flex-col items-start gap-6 md:items-end">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-muted">
            {links.map((l) => (
              <li key={l.label}>
                {l.href.startsWith("mailto:") ? <a href={l.href} className="hover:text-lime">{l.label}</a> : <Link href={l.href} className="hover:text-lime">{l.label}</Link>}
              </li>
            ))}
          </ul>
          <CoffeeButton compact className="-ml-4 md:ml-0 md:-mr-4" />
        </div>
      </div>
      <p className="border-t border-line px-5 py-6 text-center text-xs text-muted">© {new Date().getFullYear()} SongYou. Free to download and use.</p>
    </footer>
  );
}
