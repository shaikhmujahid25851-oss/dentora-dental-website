import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Treatment } from "@/data/treatments";
import type { Dentist } from "@/data/dentists";
import type { Story } from "@/data/content";
import { DemoBadge } from "./Layout";
import { TreatmentIcon } from "./Icons";

export function TreatmentCard({ treatment }: { treatment: Treatment }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-mint-deep transition-colors group-hover:bg-navy group-hover:text-white">
        <TreatmentIcon name={treatment.icon} className="h-7 w-7" />
      </span>
      <h3 className="text-xl font-bold">{treatment.name}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-subtle">{treatment.short}</p>
      <Link
        href={`/treatments/${treatment.slug}`}
        className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-dark after:absolute after:inset-0 after:content-['']"
      >
        Learn more
        <span className="sr-only"> about {treatment.name}</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </article>
  );
}

export function DentistCard({ dentist }: { dentist: Dentist }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/5] overflow-hidden bg-sky">
        <Image
          src={dentist.image.src}
          alt={dentist.image.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          style={dentist.imagePosition ? { objectPosition: dentist.imagePosition } : { objectPosition: "50% 20%" }}
        />
        <DemoBadge className="absolute left-4 top-4">Fictional profile</DemoBadge>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{dentist.name}</h3>
        <p className="mt-1 text-sm font-semibold text-brand-dark">{dentist.specialty}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-subtle">{dentist.bio}</p>
        <Link
          href={`/dentists/${dentist.slug}`}
          className="mt-5 inline-flex items-center gap-2 font-semibold text-navy after:absolute after:inset-0 after:content-['']"
        >
          View profile
          <span className="sr-only"> of {dentist.name}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function StoryCard({ story, featured = false }: { story: Story; featured?: boolean }) {
  const initials = story.name
    .replace(/\(sample\)/i, "")
    .trim()
    .split(/\s+/)
    .filter((w) => w.toLowerCase() !== "the")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <figure
      className={`flex h-full flex-col rounded-3xl border border-line p-7 shadow-soft ${featured ? "bg-navy text-white" : "bg-white"}`}
    >
      <DemoBadge className="self-start">{story.context}</DemoBadge>
      <blockquote className={`mt-6 flex-1 text-lg leading-relaxed ${featured ? "text-white" : "text-navy"}`}>
        <span aria-hidden="true" className="mr-1 font-display text-3xl leading-none text-brand">“</span>
        {story.quote}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span
          aria-hidden="true"
          className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold ${featured ? "bg-white/15 text-white" : "bg-sky text-brand-dark"}`}
        >
          {initials}
        </span>
        <span>
          <span className={`block font-semibold ${featured ? "text-white" : "text-navy"}`}>{story.name}</span>
          <span className={`block text-sm ${featured ? "text-sky/80" : "text-subtle"}`}>{story.treatment}</span>
        </span>
      </figcaption>
    </figure>
  );
}
