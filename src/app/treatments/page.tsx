import { Info } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Layout";
import { TreatmentCard } from "@/components/ui/Cards";
import { CTASection } from "@/components/ui/CTASection";
import { treatments } from "@/data/treatments";

export const metadata = buildMetadata({
  title: "Dental Treatments",
  description:
    "Explore 12 general dental treatments at the DENTORA demo clinic, from check-ups and cleaning to cosmetic dentistry, implants and pediatric care.",
  path: "/treatments",
});

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title="Dental care, explained clearly."
        description="Browse our treatment guides. Each page offers general, educational information to help you prepare for a conversation with a dentist."
        crumbs={[{ label: "Treatments" }]}
      />
      <Section tone="canvas" className="!pt-8">
        <p className="mb-10 flex gap-3 rounded-2xl bg-mint/70 p-5 text-sm leading-relaxed text-mint-deep">
          <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>
            Information on this website is general and educational. It is not a diagnosis or medical advice, and outcomes cannot be
            guaranteed. Always speak with a qualified dentist about your own situation.
          </span>
        </p>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t) => (
            <li key={t.slug}>
              <TreatmentCard treatment={t} />
            </li>
          ))}
        </ul>
      </Section>
      <CTASection />
    </>
  );
}
