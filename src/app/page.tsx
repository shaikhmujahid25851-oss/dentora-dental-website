import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import {
  AboutPreview,
  DentistsSection,
  ExperienceSection,
  FaqPreview,
  GalleryPreview,
  StoriesSection,
  TreatmentsSection,
  TrustSection,
} from "@/components/home/HomeSections";
import { CTASection } from "@/components/ui/CTASection";

export const metadata = buildMetadata({
  title: "DENTORA — Dental & Smile Care | Confident Smiles. Thoughtful Care.",
  description:
    "Explore DENTORA, a fictional demo dental clinic: comfortable, modern dental care, treatment guides, dentist profiles and an appointment request experience.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSection />
      <AboutPreview />
      <TreatmentsSection />
      <DentistsSection />
      <ExperienceSection />
      <StoriesSection />
      <GalleryPreview />
      <FaqPreview />
      <div className="bg-canvas pt-0">
        <CTASection />
      </div>
    </>
  );
}
