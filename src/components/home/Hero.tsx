import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, HeartHandshake, MessagesSquare, Sparkles } from "lucide-react";
import { images } from "@/data/images";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container, DemoBadge } from "@/components/ui/Layout";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const indicators = [
  { icon: HeartHandshake, label: "Patient-first approach" },
  { icon: MessagesSquare, label: "Clear communication" },
  { icon: Sparkles, label: "Modern, calm clinic" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-gradient-to-b from-sky/70 via-canvas to-canvas">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-mint/60 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-20 h-[26rem] w-[26rem] rounded-full bg-brand/10 blur-3xl" />
      <Container className="relative grid items-center gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-20">
        <div className="animate-fade-up">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-dark">
            <span aria-hidden="true" className="h-px w-8 bg-brand-dark" />
            Your smile, our priority
          </p>
          <h1 id="hero-title" className="text-[2.6rem] font-extrabold leading-[1.04] sm:text-6xl lg:text-[4.1rem]">
            A Healthier Smile Starts With Thoughtful Care.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-subtle">
            Discover comfortable, modern dental care designed around you. From routine checkups to smile transformations,
            your journey starts here.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/appointment" size="lg">
              Book an Appointment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#treatments" variant="outline" size="lg">
              Explore Treatments
            </ButtonLink>
          </div>
          <div className="mt-4">
            <WhatsAppButton variant="ghost" label="Ask on WhatsApp" className="!px-0 underline-offset-4 hover:underline" />
          </div>

          <div className="mt-10 border-t border-line pt-7">
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-subtle">
              What we aim for <DemoBadge>Demo highlights</DemoBadge>
            </p>
            <ul className="grid gap-4 sm:grid-cols-3">
              {indicators.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 text-sm font-semibold text-navy">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-dark shadow-soft">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl pb-8 lg:max-w-none">
          <div aria-hidden="true" className="absolute -right-4 -top-4 h-full w-full rounded-[2.5rem] bg-mint sm:-right-6 sm:-top-6" />
          <div aria-hidden="true" className="absolute -left-6 top-12 hidden h-24 w-24 rounded-full border-[14px] border-brand/15 sm:block" />
          <div className="relative aspect-[5/6] overflow-hidden rounded-[2.5rem] bg-white shadow-lift ring-1 ring-white sm:aspect-[4/4.3]">
            <Image
              src={images.hero.src}
              alt={images.hero.alt}
              fill
              priority
              sizes="(min-width: 1024px) 46vw, (min-width: 640px) 576px, 100vw"
              className="object-cover object-[35%_50%]"
            />
          </div>
          <div className="absolute -bottom-0 left-3 right-3 flex items-center gap-4 rounded-3xl bg-white p-4 shadow-lift ring-1 ring-line sm:-left-6 sm:right-auto sm:max-w-xs sm:p-5 lg:bottom-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky text-brand-dark">
              <CalendarDays className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-navy">Request a visit</p>
              <p className="text-xs text-subtle">{siteConfig.hours[0].short} · demo hours</p>
              <Link href="/appointment" className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-brand-dark hover:underline">
                Choose a date <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <DemoBadge className="absolute right-4 top-4 bg-white/95 shadow-soft">Demo imagery</DemoBadge>
        </div>
      </Container>
    </section>
  );
}
