import type { Metadata } from "next";
import DownloadCard from "@/components/download/DownloadCard";
import ReleaseHistory from "@/components/download/ReleaseHistory";
import InstallationGuide from "@/components/download/InstallationGuide";
import { releases, latestRelease } from "@/lib/releases";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Download",
  description: "Download the latest SongYou APK for Android. Free, with release notes and simple install steps.",
  alternates: { canonical: "/download" },
};

// The visitor and download counts refresh every five minutes.
export const revalidate = 300;

export default function DownloadPage() {
  const latest = latestRelease();
  if (!latest) {
    return (
      <section className="px-5 pb-32 pt-40 text-center">
        <h1 className="text-4xl font-extrabold">A new version is on its way</h1>
        <p className="mt-4 text-muted">There&apos;s no release to download right now. Please check back soon.</p>
      </section>
    );
  }
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    operatingSystem: "Android",
    applicationCategory: "MultimediaApplication",
    softwareVersion: latest.version,
    fileSize: `${Math.round(latest.sizeBytes / 1_000_000)}MB`,
    datePublished: latest.releasedOn,
    downloadUrl: `${site.url}/api/download`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  };
  return (
    <div className="space-y-24 px-5 pb-32 pt-32 sm:px-8 sm:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DownloadCard release={latest} />
      <ReleaseHistory releases={releases} />
      <InstallationGuide />
    </div>
  );
}
