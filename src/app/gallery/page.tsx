import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Layout";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CTASection } from "@/components/ui/CTASection";

export const metadata = buildMetadata({
  title: "Clinic Gallery",
  description:
    "Browse demo photography of the DENTORA clinic: interiors, reception, treatment rooms, equipment and team environment.",
  path: "/gallery",
  image: "/images/clinic-1.jpg",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Step inside DENTORA."
        description="A look at the spaces, equipment and atmosphere of our fictional demo clinic. Images are stock and AI-generated demo imagery; no patients are shown."
        crumbs={[{ label: "Gallery" }]}
      />
      <Section tone="canvas" className="!pt-8">
        <GalleryGrid />
      </Section>
      <CTASection />
    </>
  );
}
