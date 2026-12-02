import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarCheck, Info } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getTreatment, treatments } from "@/data/treatments";
import { Breadcrumbs } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { Accordion } from "@/components/ui/Accordion";
import { CTASection } from "@/components/ui/CTASection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { TreatmentIcon } from "@/components/ui/Icons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) return {};
  return buildMetadata({
    title: `${t.name} — Treatment Guide`,
    description: `${t.short} General, educational information about ${t.name.toLowerCase()} from the DENTORA demo clinic.`,
    path: `/treatments/${t.slug}`,
    image: t.image.src,
  });
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) notFound();

  const others = treatments.filter((o) => o.slug !== t.slug).slice(0, 3);
  const waMessage = `Hello DENTORA, I'd like to ask about ${t.name}. Could you tell me about booking a consultation?`;

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-sky/70 to-canvas">
        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-fade-up">
            <Breadcrumbs items={[{ label: "Treatments", href: "/treatments" }, { label: t.name }]} />
            <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-mint-deep">
              <TreatmentIcon name={t.icon} className="h-7 w-7" />
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">{t.name}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-subtle">{t.short}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={`/appointment?treatment=${t.slug}`} size="lg">
                <CalendarCheck className="h-5 w-5" aria-hidden="true" /> Book a Consultation
              </ButtonLink>
              <WhatsAppButton message={waMessage} size="lg" label="Ask on WhatsApp" />
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] bg-white shadow-lift ring-1 ring-line">
            <Image src={t.image.src} alt={t.image.alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </Container>
      </section>

      <Section tone="white" labelledBy="overview-title">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
          <div>
            <SectionHeading id="overview-title" eyebrow="Overview" title={`About ${t.name.toLowerCase()}`} />
            <p className="mt-6 text-xl leading-relaxed text-navy">{t.overview}</p>
            <h2 className="mt-12 text-2xl font-extrabold">A general explanation</h2>
            <div className="mt-5 space-y-5 text-lg leading-relaxed text-subtle">
              {t.explanation.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-8 flex gap-3 rounded-2xl bg-mint/70 p-5 text-sm leading-relaxed text-mint-deep">
              <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                This information is general and educational. It is not a diagnosis, and results cannot be guaranteed. Only a
                qualified dentist can advise on your individual needs.
              </span>
            </p>
          </div>
          <aside className="h-fit rounded-3xl bg-navy p-7 text-white lg:sticky lg:top-28">
            <h2 className="text-xl font-extrabold !text-white">Interested in {t.name.toLowerCase()}?</h2>
            <p className="mt-3 text-sm leading-relaxed text-sky/85">
              Request a demo consultation, or send a prefilled WhatsApp enquiry.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink href={`/appointment?treatment=${t.slug}`} variant="light">
                Request appointment
              </ButtonLink>
              <WhatsAppButton message={waMessage} />
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="canvas" labelledBy="consult-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="consult-title" eyebrow="When to consult" title="When you may wish to speak with a dentist" />
            <ul className="mt-8 space-y-3">
              {t.consultWhen.map((c) => (
                <li key={c} className="flex gap-3 rounded-2xl border border-line bg-white p-4 shadow-soft">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <span className="text-navy">{c}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-subtle">
              In case of severe pain, swelling or injury, please contact a local dentist or urgent care service promptly.
            </p>
          </div>
          <div>
            <SectionHeading eyebrow="What to expect" title="Your consultation, step by step" />
            <ol className="mt-8 space-y-4">
              {t.expect.map((e, i) => (
                <li key={e} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-display font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="pt-2 leading-relaxed text-subtle">{e}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="faq-title" eyebrow="Common questions" title={`${t.name} FAQs`} />
          <Accordion items={t.faqs} />
        </div>
      </Section>

      <Section tone="canvas" labelledBy="more-title" className="!pb-12">
        <SectionHeading id="more-title" eyebrow="Keep exploring" title="Other treatments" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/treatments/${o.slug}`}
                className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-mint-deep">
                  <TreatmentIcon name={o.icon} />
                </span>
                <span className="font-semibold text-navy">{o.name}</span>
                <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-brand-dark transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CTASection title={`Ready to talk about ${t.name.toLowerCase()}?`} whatsappMessage={waMessage} />
    </>
  );
}
