import { CalendarClock, ClipboardCheck, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Layout";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const metadata = buildMetadata({
  title: "Request an Appointment",
  description:
    "Try the DENTORA appointment request experience. This is a demo form: it validates your details but does not book a real appointment.",
  path: "/appointment",
});

type Props = { searchParams: Promise<{ treatment?: string | string[] }> };

export default async function AppointmentPage({ searchParams }: Props) {
  const { treatment } = await searchParams;
  const defaultTreatment = Array.isArray(treatment) ? treatment[0] : (treatment ?? "");

  return (
    <>
      <PageHero
        eyebrow="Appointments"
        title="Request an appointment."
        description="Tell us what you're looking for and when suits you. This is a demo experience: no real appointment is created, and nothing is sent."
        crumbs={[{ label: "Appointment" }]}
      />
      <Section tone="canvas" className="!pt-6">
        <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-14">
          <AppointmentForm defaultTreatment={defaultTreatment} />
          <aside className="space-y-6 lg:sticky lg:top-28" aria-label="Appointment information">
            <div className="rounded-3xl border border-line bg-white p-7 shadow-soft">
              <h2 className="flex items-center gap-2 text-lg font-extrabold">
                <CalendarClock className="h-5 w-5 text-brand-dark" aria-hidden="true" /> Opening hours
                <span className="rounded bg-mint px-1.5 py-0.5 text-[0.62rem] font-bold uppercase tracking-wider text-mint-deep">Demo</span>
              </h2>
              <dl className="mt-4 space-y-2 text-sm">
                {siteConfig.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4">
                    <dt className="text-subtle">{h.days}</dt>
                    <dd className="font-semibold text-navy">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-3xl border border-line bg-white p-7 shadow-soft">
              <h2 className="flex items-center gap-2 text-lg font-extrabold">
                <ClipboardCheck className="h-5 w-5 text-brand-dark" aria-hidden="true" /> What happens next
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-subtle">
                In a live clinic, the team would review your request and contact you to confirm a time. Here, validation is the
                last step — and nothing is confirmed.
              </p>
            </div>
            <div className="rounded-3xl bg-navy p-7 text-white">
              <h2 className="flex items-center gap-2 text-lg font-extrabold !text-white">
                <ShieldCheck className="h-5 w-5 text-mint" aria-hidden="true" /> Prefer to chat?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-sky/85">Start a quick WhatsApp enquiry instead.</p>
              <WhatsAppButton
                className="mt-5"
                message="Hello DENTORA, I'd like to ask about booking an appointment."
                label="Enquire on WhatsApp"
              />
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
