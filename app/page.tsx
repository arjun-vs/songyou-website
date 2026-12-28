import Hero from "@/components/home/Hero";
import Introduction from "@/components/home/Introduction";
import FeatureShowcase from "@/components/home/FeatureShowcase";
import AppPreview from "@/components/home/AppPreview";
import DownloadCTA from "@/components/home/DownloadCTA";
import SupportSection from "@/components/home/SupportSection";
import { latestRelease } from "@/lib/releases";

// The visitor and download counts refresh every five minutes.
export const revalidate = 300;

export default function Home() {
  return (
    <>
      <Hero version={latestRelease()?.version} />
      <Introduction />
      <FeatureShowcase />
      <AppPreview />
      <DownloadCTA />
      <SupportSection />
    </>
  );
}
