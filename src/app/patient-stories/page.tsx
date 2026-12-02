import { Info } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { DemoBadge, Section } from "@/components/ui/Layout";
import { StoryCard } from "@/components/ui/Cards";
import { CTASection } from "@/components/ui/CTASection";
import { stories } from "@/data/content";

export const metadata = buildMetadata({
  title: "Patient Stories (Fictional Samples)",
  description:
    "Editorial-style patient story layouts featuring clearly fictional sample stories for the DENTORA demo clinic. These are not real reviews.",
  path: "/patient-stories",
});

export default function PatientStoriesPage() {
  const [lead, ...rest] = stories;
  return (
    <>
      <PageHero
        eyebrow="Patient stories"
        title="Imagined experiences, told with care."
        description="A demonstration of how patient stories could be presented. Every story here is fictional sample content, not a real or verified review."
        crumbs={[{ label: "Patient Stories" }]}
      />
      <Section tone="canvas" className="!pt-8">
        <p className="mb-10 flex gap-3 rounded-2xl bg-mint/70 p-5 text-sm leading-relaxed text-mint-deep">
          <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>
            <strong>Fictional sample content.</strong> The names, quotes and situations below were written for demonstration only.
            They do not describe real patients, and no outcomes or before-and-after results are claimed.
          </span>
        </p>

        <article className="grid overflow-hidden rounded-[2rem] bg-navy text-white shadow-lift lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 sm:p-12 lg:p-14">
            <DemoBadge>Featured sample story</DemoBadge>
            <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-mint">{lead.treatment}</p>
            <h2 className="mt-3 text-3xl font-extrabold !text-white sm:text-4xl">
              <span aria-hidden="true">“</span>
              {lead.quote}
              <span aria-hidden="true">”</span>
            </h2>
            <p className="mt-6 font-semibold">{lead.name}</p>
          </div>
          <div className="space-y-4 bg-white/5 p-8 text-sky/90 sm:p-12 lg:p-14">
            {lead.body.map((p) => (
              <p key={p} className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </article>

        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((s) => (
            <li key={s.slug}>
              <article className="flex h-full flex-col">
                <StoryCard story={s} />
                <div className="mt-4 space-y-2 px-2 text-sm leading-relaxed text-subtle">
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>
      <CTASection />
    </>
  );
}
