import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Heart, MessageCircleMore, Sofa, Sparkles, Stethoscope, UserRoundCheck, ClipboardList, Building2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { DemoBadge, Section, SectionHeading } from "@/components/ui/Layout";
import { DentistCard, StoryCard, TreatmentCard } from "@/components/ui/Cards";
import { Accordion } from "@/components/ui/Accordion";
import { dentists } from "@/data/dentists";
import { featuredTreatments } from "@/data/treatments";
import { homeFaqs, stories } from "@/data/content";
import { images } from "@/data/images";

export function TrustSection() {
  const items = [
    { icon: UserRoundCheck, title: "Patient-first approach", text: "Appointments built around your comfort, questions and pace, never a rushed checklist." },
    { icon: Building2, title: "Modern facilities", text: "A clean, calm clinic with up-to-date equipment designed to make visits easier." },
    { icon: Stethoscope, title: "Experienced-care concept", text: "A team model centred on clinical thoughtfulness, continuity and clear explanations." },
    { icon: ClipboardList, title: "Personalised treatment planning", text: "Options explained in plain language, with written plans and no pressure to decide." },
  ];
  return (
    <Section tone="white" labelledBy="trust-title" className="!py-16 sm:!py-20">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading id="trust-title" eyebrow="Why DENTORA" title="Care built on trust, comfort and clarity." />
        <DemoBadge className="self-start">Concept highlights — fictional clinic</DemoBadge>
      </div>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="rounded-3xl bg-canvas p-7 ring-1 ring-line transition hover:bg-sky/60">
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-dark shadow-soft">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-subtle">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function AboutPreview() {
  const points = ["A comfortable, calming environment", "A modern, technology-supported approach", "A patient-centred experience from first hello"];
  return (
    <Section tone="canvas" labelledBy="about-preview-title">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative pb-10 pr-8 sm:pr-12">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src={images.aboutChair.src} alt={images.aboutChair.alt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 aspect-square w-1/2 overflow-hidden rounded-[1.75rem] border-[6px] border-canvas shadow-lift">
            <Image src={images.aboutTablet.src} alt={images.aboutTablet.alt} fill sizes="(min-width: 1024px) 20vw, 45vw" className="object-cover" />
          </div>
        </div>
        <div>
          <SectionHeading
            id="about-preview-title"
            eyebrow="About the clinic"
            title="Care That Goes Beyond Your Teeth."
            description="DENTORA imagines a dental practice where you feel welcome from the moment you arrive. We take time to listen, explain clearly and plan treatment around your life, so every visit feels a little easier."
          />
          <ul className="mt-8 space-y-4">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 font-medium text-navy">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint-deep" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <ButtonLink href="/about" size="lg" className="mt-10">
            Discover Our Clinic <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}

export function TreatmentsSection() {
  return (
    <Section id="treatments" tone="white" labelledBy="treatments-title">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          id="treatments-title"
          eyebrow="Treatments"
          title="Dental care for every stage of your smile."
          description="Browse our most popular services. Each page offers general, educational information to help you prepare for a conversation with a dentist."
        />
        <ButtonLink href="/treatments" variant="outline" className="self-start">
          View all 12 treatments
        </ButtonLink>
      </div>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredTreatments.map((t) => (
          <li key={t.slug}>
            <TreatmentCard treatment={t} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function DentistsSection() {
  return (
    <Section tone="canvas" labelledBy="dentists-title">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          id="dentists-title"
          eyebrow="Meet our dentists"
          title="Friendly experts, here to guide you."
          description="Profiles below are fictional sample dentists created for this demo — not real practitioners."
        />
        <ButtonLink href="/dentists" variant="outline" className="self-start">
          Meet the whole team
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
  );
}

export function ExperienceSection() {
  const items = [
    { icon: Heart, title: "Personalised Care", text: "Your goals, concerns and comfort shape every recommendation. No two smiles, or plans, are alike." },
    { icon: MessageCircleMore, title: "Clear Communication", text: "Plain-language explanations, written plans and time for questions, so you always know what happens next." },
    { icon: Sofa, title: "Comfortable Environment", text: "A calm, bright space with considerate pacing and breaks whenever you need them." },
  ];
  return (
    <Section tone="navy" labelledBy="experience-title">
      <SectionHeading
        id="experience-title"
        light
        eyebrow="Patient experience"
        title="A More Comfortable Dental Experience."
        description="Dentistry works best when you feel at ease. These are the principles that guide how DENTORA imagines every visit."
      />
      <ul className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10">
            <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-navy">
              <Icon className="h-7 w-7" aria-hidden="true" />
            </span>
            <h3 className="text-xl font-bold !text-white">{title}</h3>
            <p className="mt-3 leading-relaxed text-sky/85">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function StoriesSection() {
  return (
    <Section tone="sky" labelledBy="stories-title">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          id="stories-title"
          eyebrow="Patient stories"
          title="Imagined experiences, told with care."
          description="These stories are fictional samples that demonstrate the layout. They are not real patient reviews."
        />
        <ButtonLink href="/patient-stories" variant="outline" className="self-start">
          Read more samples
        </ButtonLink>
      </div>
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {stories.slice(0, 3).map((s, i) => (
          <li key={s.slug}>
            <StoryCard story={s} featured={i === 1} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function GalleryPreview() {
  const tiles = [
    { img: images.clinic1, cls: "col-span-2 row-span-2" },
    { img: images.reception1, cls: "" },
    { img: images.equip2, cls: "" },
    { img: images.room1, cls: "" },
    { img: images.team2, cls: "" },
  ];
  return (
    <Section tone="white" labelledBy="gallery-title">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          id="gallery-title"
          eyebrow="Inside the clinic"
          title="A space designed to put you at ease."
          description="A look at the interiors, reception, treatment rooms and equipment of our fictional demo clinic."
        />
        <ButtonLink href="/gallery" variant="outline" className="self-start">
          Open full gallery
        </ButtonLink>
      </div>
      <ul className="mt-12 grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:grid-cols-4">
        {tiles.map(({ img, cls }, i) => (
          <li key={img.src} className={`relative overflow-hidden rounded-3xl bg-sky shadow-soft ${cls} ${i === 0 ? "lg:col-span-2" : ""}`}>
            <Link href="/gallery" className="group absolute inset-0 block" aria-label={`Open gallery: ${img.alt}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function FaqPreview() {
  return (
    <Section tone="canvas" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading
            id="faq-title"
            eyebrow="FAQs"
            title="Questions, answered."
            description="A few of the things people often ask before visiting a dental clinic."
          />
          <ButtonLink href="/faqs" variant="outline" size="lg" className="mt-8">
            <Sparkles className="h-4 w-4" aria-hidden="true" /> See all FAQs
          </ButtonLink>
        </div>
        <Accordion items={homeFaqs} />
      </div>
    </Section>
  );
}
