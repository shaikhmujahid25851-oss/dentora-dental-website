import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Layout";
import { DentistCard } from "@/components/ui/Cards";
import { CTASection } from "@/components/ui/CTASection";
import { dentists } from "@/data/dentists";
import { Info } from "lucide-react";

export const metadata = buildMetadata({
  title: "Our Dentists",
  description:
    "Meet the fictional sample dentists of the DENTORA demo clinic: general, orthodontic, implant and pediatric specialties.",
  path: "/dentists",
});

export default function DentistsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our dentists"
        title="Meet the team behind your care."
        description="Friendly, thoughtful dentists who take time to listen and explain. All profiles on this page are fictional samples for demonstration purposes."
        crumbs={[{ label: "Our Dentists" }]}
      />
      <Section tone="canvas" className="!pt-8">
        <p className="mb-10 flex gap-3 rounded-2xl bg-mint/70 p-5 text-sm leading-relaxed text-mint-deep">
          <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>
            <strong>Demo notice:</strong> The dentists, specialties and qualifications shown are fictional examples. They are not
            real practitioners, and no professional registration details are given.
          </span>
        </p>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dentists.map((d) => (
            <li key={d.slug}>
              <DentistCard dentist={d} />
            </li>
          ))}
        </ul>
      </Section>
      <CTASection />
    </>
  );
}
