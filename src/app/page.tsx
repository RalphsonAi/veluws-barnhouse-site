import { Hero } from "@/components/home/Hero";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { SplitFeature } from "@/components/home/SplitFeature";
import { HowItWorks } from "@/components/home/HowItWorks";
import { HorizontalGallery } from "@/components/home/HorizontalGallery";
import { ReviewsStrip } from "@/components/home/ReviewsStrip";
import { FAQAccordion } from "@/components/home/FAQAccordion";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Hero />
      <FeatureGrid />
      <SplitFeature />
      <HowItWorks />
      <HorizontalGallery />
      <ReviewsStrip />
      <FAQAccordion />
      <SiteFooter />
    </div>
  );
}
