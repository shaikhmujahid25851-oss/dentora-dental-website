import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Layout";
import { Accordion } from "@/components/ui/Accordion";
import { CTASection } from "@/components/ui/CTASection";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqCategories } from "@/data/content";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about appointments, general and cosmetic dentistry, payments and the patient experience at the DENTORA demo clinic.",
  path: "/faqs",
});

export default function FaqsPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqCategories.flatMap((c) =>
      c.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
    ),
  };
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHero
        eyebrow="FAQs"
        title="Your questions, answered."
        description="General information about visiting a dental clinic. As DENTORA is a demo, policy answers describe how a real clinic might respond."
        crumbs={[{ label: "FAQs" }]}
      />
      <Section tone="canvas" className="!pt-8">
        <div className="grid gap-12 lg:grid-cols-[0.3fr_0.7fr] lg:gap-16">
          <nav aria-label="FAQ categories" className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-subtle">Jump to</p>
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {faqCategories.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="block rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy transition hover:border-navy lg:rounded-xl lg:border-transparent lg:bg-transparent lg:hover:bg-sky"
                  >
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-14">
            {faqCategories.map((c) => (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`}>
                <h2 id={`${c.id}-title`} className="mb-6 text-2xl font-extrabold sm:text-3xl">
                  {c.title}
                </h2>
                <Accordion items={c.items} />
              </section>
            ))}
          </div>
        </div>
      </Section>
      <CTASection title="Still have a question?" description="Send us a message or start a WhatsApp enquiry. (Demo clinic: replies are illustrative.)" />
    </>
  );
}
