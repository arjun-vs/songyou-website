import type { Metadata } from "next";
import Hero from "@/components/songyou/Hero";
import NewYear, { newYearSeason } from "@/components/songyou/NewYear";
import Introduction from "@/components/songyou/Introduction";
import FeatureShowcase from "@/components/songyou/FeatureShowcase";
import AppPreview from "@/components/songyou/AppPreview";
import { TelegramGroup } from "@/components/community/TelegramGroup";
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
  const year = newYearSeason();
  return (
    <>
      <Hero version={app.releases[0]?.version} newYear={year} />
      {year !== null && <NewYear year={year} />}
      <Introduction />
      <FeatureShowcase />
      <AppPreview />
      <TelegramGroup text="Post what you would like SongYou to do next, report what does not work, and hear about updates first." />
      <DownloadSection app={app} installNote="For Android Auto: it hides apps that are not from the Play Store until you allow them. In the phone's Android Auto settings, tap Version, tap the version details 10 times and confirm, then open the three-dot menu, Developer settings, and turn on Unknown sources. It allows other media apps too, so keep only apps you trust. (Apple CarPlay works with iPhones only.)" />
    </>
  );
}
