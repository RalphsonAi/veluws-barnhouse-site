import { Hero } from "@/components/home/Hero";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { HowItWorks } from "@/components/home/HowItWorks";
import { HorizontalGallery } from "@/components/home/HorizontalGallery";
import { RequestSection } from "@/components/home/RequestSection";
import { ReviewsStrip } from "@/components/home/ReviewsStrip";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Hero />
      <FeatureGrid />
      <HorizontalGallery />
      <HowItWorks />
      <RequestSection />
      <ReviewsStrip />
      <SiteFooter />
    </div>
  );
}
