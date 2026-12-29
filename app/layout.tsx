import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Manrope, Sarina } from "next/font/google";
import { site } from "@/lib/config";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PublicOnly from "@/components/layout/PublicOnly";
import { FlyingMimi } from "@/components/support/FlyingMimi";
import Tracker from "@/components/shared/Tracker";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const sarina = Sarina({ subsets: ["latin"], weight: "400", variable: "--font-sarina", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, title: `${site.name}: ${site.tagline}`, description: site.description },
  twitter: { card: "summary_large_image", title: `${site.name}: ${site.tagline}`, description: site.description },
};

export const viewport: Viewport = { themeColor: "#0B0A0F" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${sarina.variable} ${bricolage.variable}`}>
      <body className="min-h-dvh overflow-x-hidden">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <PublicOnly><Footer /><FlyingMimi /></PublicOnly>
        <Tracker />
      </body>
    </html>
  );
}
