import type { Metadata } from "next";
import Hero from "@/components/songyou/Hero";
import Introduction from "@/components/songyou/Introduction";
import FeatureShowcase from "@/components/songyou/FeatureShowcase";
import AppPreview from "@/components/songyou/AppPreview";
import { DownloadSection } from "@/components/apps/DownloadSection";
import { findApp } from "@/lib/apps";

const app = findApp("songyou")!;

export const metadata: Metadata = {
  title: app.name,
  description: app.description,
  alternates: { canonical: "/songyou" },
};

// The download count refreshes every half hour, so visits don't keep the free database awake.
export const revalidate = 1800;

export default function SongYouPage() {
  return (
    <>
      <Hero version={app.releases[0]?.version} />
      <Introduction />
      <FeatureShowcase />
      <AppPreview />
      <DownloadSection app={app} />
    </>
  );
}
