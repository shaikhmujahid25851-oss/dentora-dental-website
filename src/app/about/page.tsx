import Image from "next/image";
import { Eye, HandHeart, MessagesSquare, ScanSearch, ShieldCheck, Sofa, Sparkles } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading, DemoBadge } from "@/components/ui/Layout";
import { DentistCard } from "@/components/ui/Cards";
import { CTASection } from "@/components/ui/CTASection";
import { dentists } from "@/data/dentists";
import { images } from "@/data/images";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about DENTORA, a fictional demo dental clinic built around patient-first care, clear communication and a calm, modern environment.",
  path: "/about",
  image: "/images/about-exam.jpg",
});

const values = [
  { icon: HandHeart, title: "Compassion", text: "We listen first. Every patient's comfort and concerns come before the clock." },
  { icon: MessagesSquare, title: "Clarity", text: "Plain-language explanations, written plans and honest answers to every question." },
  { icon: ShieldCheck, title: "Integrity", text: "Recommendations based on what is right for you, with options and alternatives explained." },
  { icon: Sparkles, title: "Craft", text: "Careful, considered dentistry and a calm, clean environment that reflects it." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About DENTORA"
        title="A dental clinic designed around people, not procedures."
        description="DENTORA is a fictional demo clinic. This page imagines the values, environment and care approach of a modern, patient-first dental practice."
        crumbs={[{ label: "About Us" }]}
        image={images.aboutExam}
      >
        <ButtonLink href="/appointment" size="lg">
          Book an Appointment
        </ButtonLink>
        <ButtonLink href="/dentists" variant="outline" size="lg">
          Meet our dentists
        </ButtonLink>
      </PageHero>

      <Section tone="white" labelledBy="intro-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading id="intro-title" eyebrow="Our story" title="Care that goes beyond your teeth." />
          <div className="space-y-5 text-lg leading-relaxed text-subtle">
            <p>
              Many people delay dental visits because of worry, uncertainty or past experiences. DENTORA was imagined as a clinic
              that gently changes that, with unhurried appointments, a welcoming space and a team that explains every step.
            </p>
            <p>
              Our imagined approach blends preventive care, restorative treatment and cosmetic options under one roof, always
              built on conversation. You decide what feels right, and we make sure you have the information to do so.
            </p>
            <DemoBadge>Fictional clinic narrative</DemoBadge>
          </div>
        </div>
      </Section>

      <Section tone="canvas" labelledBy="values-title">
        <SectionHeading
          id="values-title"
          eyebrow="Mission & values"
          title="Our mission: make confident smiles feel effortless."
          description="To provide thoughtful, transparent dental care in a calm environment, so patients feel informed, respected and comfortable."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-3xl border border-line bg-white p-7 shadow-soft">
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-mint-deep">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-subtle">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="navy" labelledBy="philosophy-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src={images.aboutPlan.src} alt={images.aboutPlan.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHeading
              id="philosophy-title"
              light
              eyebrow="Patient-first philosophy"
              title="You are part of every decision."
            />
            <ul className="mt-8 space-y-5 text-sky/90">
              {[
                ["Time to talk", "Appointments begin with conversation, not instruments."],
                ["Options, not pressure", "We explain alternatives, including waiting, so you can decide at your pace."],
                ["Your comfort, your signal", "Agree a sign to pause at any time during treatment."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-mint" />
                  <p>
                    <strong className="text-white">{t}.</strong> {d}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="environment-title">
        <SectionHeading
          id="environment-title"
          eyebrow="Clinic environment"
          title="Bright, calm and thoughtfully designed."
          description="Natural light, clean lines and quiet treatment rooms help the clinic feel less clinical. (Demo photography.)"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[images.clinic2, images.reception1, images.room1].map((img, i) => (
            <div key={img.src} className={`relative overflow-hidden rounded-3xl shadow-soft ${i === 1 ? "aspect-[3/4] sm:mt-10" : "aspect-[3/4]"}`}>
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      </Section>

      <Section tone="canvas" labelledBy="tech-title">
        <SectionHeading
          id="tech-title"
          eyebrow="Technology & care approach"
          title="Modern tools, used with a human touch."
          description="Technology supports good dentistry; it does not replace conversation. Here is how we imagine it being used."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { icon: ScanSearch, title: "Digital imaging where appropriate", text: "Clear images can help dentists explain what they see and plan care, used only when clinically justified." },
            { icon: Eye, title: "Visual explanations", text: "Screens and models help you see and understand your options, rather than just hear about them." },
            { icon: Sofa, title: "Comfort-led equipment", text: "Supportive chairs, soft lighting and quiet equipment help keep visits relaxed." },
          ].map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-3xl border border-line bg-white p-8 shadow-soft">
              <Icon className="h-8 w-8 text-brand-dark" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-subtle">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" labelledBy="team-title">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="team-title"
            eyebrow="Our team"
            title="Meet the people behind your care."
            description="A fictional sample team created for this demo."
          />
          <ButtonLink href="/dentists" variant="outline" className="self-start">
            View all dentists
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
