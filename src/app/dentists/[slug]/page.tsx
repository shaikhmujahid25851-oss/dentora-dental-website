import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, GraduationCap, Info, Quote } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { dentists, getDentist } from "@/data/dentists";
import { getTreatment } from "@/data/treatments";
import { Breadcrumbs } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Container, DemoBadge, Section, SectionHeading } from "@/components/ui/Layout";
import { CTASection } from "@/components/ui/CTASection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { TreatmentIcon } from "@/components/ui/Icons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return dentists.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const dentist = getDentist(slug);
  if (!dentist) return {};
  return buildMetadata({
    title: `${dentist.name} — ${dentist.specialty}`,
    description: `${dentist.name} is a fictional sample dentist at the DENTORA demo clinic, focusing on ${dentist.specialty.toLowerCase()}. ${dentist.bio}`,
    path: `/dentists/${dentist.slug}`,
    image: dentist.image.src,
  });
}

export default async function DentistPage({ params }: Props) {
  const { slug } = await params;
  const dentist = getDentist(slug);
  if (!dentist) notFound();

  const related = dentist.treatmentSlugs.map(getTreatment).filter((t) => t !== undefined);
  const waMessage = `Hello DENTORA, I'd like to ask about booking a visit with ${dentist.name}.`;

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-sky/70 to-canvas">
        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-fade-up">
            <Breadcrumbs items={[{ label: "Our Dentists", href: "/dentists" }, { label: dentist.name }]} />
            <DemoBadge className="mb-5">Fictional sample profile</DemoBadge>
            <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">{dentist.name}</h1>
            <p className="mt-4 text-lg font-semibold text-brand-dark">{dentist.specialty}</p>
            <p className="mt-1 text-subtle">{dentist.role}</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-subtle">{dentist.bio}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/appointment" size="lg">
                Book an Appointment
              </ButtonLink>
              <WhatsAppButton message={waMessage} size="lg" label="Ask on WhatsApp" />
            </div>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2.5rem] bg-white shadow-lift ring-1 ring-line lg:max-w-none">
            <Image
              src={dentist.image.src}
              alt={dentist.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
              style={{ objectPosition: dentist.imagePosition ?? "50% 20%" }}
            />
          </div>
        </Container>
      </section>

      <Section tone="white" labelledBy="bio-title">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <div>
            <SectionHeading id="bio-title" eyebrow="Biography" title={`About ${dentist.name.split(" ").slice(0, 2).join(" ")}`} />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-subtle">
              {dentist.longBio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <figure className="mt-10 rounded-3xl bg-sky/60 p-7">
              <Quote className="h-6 w-6 text-brand-dark" aria-hidden="true" />
              <blockquote className="mt-3 font-display text-xl font-bold text-navy">{dentist.philosophy}</blockquote>
              <figcaption className="mt-2 text-sm text-subtle">— Sample philosophy statement</figcaption>
            </figure>
          </div>
          <aside aria-label="Areas of practice">
            <h2 className="text-xl font-extrabold">Areas of practice</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {dentist.practiceAreas.map((a) => (
                <li key={a} className="rounded-full bg-mint px-4 py-2 text-sm font-semibold text-mint-deep">
                  {a}
                </li>
              ))}
            </ul>
            <h2 className="mt-10 flex items-center gap-2 text-xl font-extrabold">
              <GraduationCap className="h-5 w-5 text-brand-dark" aria-hidden="true" /> Education
            </h2>
            <ul className="mt-5 space-y-4">
              {dentist.education.map((e) => (
                <li key={e.title} className="rounded-2xl border border-line p-4">
                  <p className="font-semibold text-navy">{e.title}</p>
                  <p className="text-sm text-subtle">{e.detail}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex gap-2 text-xs leading-relaxed text-subtle">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Education details are fictional samples. No real registration numbers are shown.
            </p>
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="canvas" labelledBy="related-title">
          <SectionHeading id="related-title" eyebrow="Treatments" title={`Treatments ${dentist.name.split(" ")[1]} may discuss with you`} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/treatments/${t.slug}`}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-mint-deep">
                    <TreatmentIcon name={t.icon} />
                  </span>
                  <span className="font-semibold text-navy">{t.name}</span>
                  <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-brand-dark transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <CTASection whatsappMessage={waMessage} />
    </>
  );
}
