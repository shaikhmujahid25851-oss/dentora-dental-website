import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { DemoBadge, Section } from "@/components/ui/Layout";
import { ContactForm } from "@/components/forms/ContactForm";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact the DENTORA demo clinic: demo phone, email, opening hours, placeholder address and a message form. All details are fictional.",
  path: "/contact",
});

export default function ContactPage() {
  const cards = [
    {
      icon: Phone,
      title: "Phone",
      body: (
        <a href={siteConfig.contact.phone.href} className="font-semibold text-brand-dark hover:underline">
          {siteConfig.contact.phone.display}
        </a>
      ),
    },
    {
      icon: Mail,
      title: "Email",
      body: (
        <a href={`mailto:${siteConfig.contact.email}`} className="break-all font-semibold text-brand-dark hover:underline">
          {siteConfig.contact.email}
        </a>
      ),
    },
    {
      icon: MapPin,
      title: "Address",
      body: (
        <address className="not-italic">
          {siteConfig.address.lines.map((l) => (
            <span key={l} className="block font-semibold text-navy">
              {l}
            </span>
          ))}
        </address>
      ),
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We'd love to hear from you."
        description="Reach the (fictional) DENTORA team by phone, email, WhatsApp or the form below. Every contact detail on this page is demo information."
        crumbs={[{ label: "Contact" }]}
      >
        <WhatsAppButton size="lg" message="Hello DENTORA, I'd like to get in touch about your dental services." />
        <ButtonLink href="/appointment" variant="outline" size="lg">
          Request an appointment
        </ButtonLink>
      </PageHero>

      <Section tone="canvas" className="!pt-6">
        <ul className="grid gap-5 md:grid-cols-3">
          {cards.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-3xl border border-line bg-white p-7 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-mint-deep">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <DemoBadge>Demo</DemoBadge>
              </div>
              <h2 className="mt-5 text-lg font-bold">{title}</h2>
              <div className="mt-2 text-subtle">{body}</div>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <ContactForm />
          <div className="space-y-6">
            <section aria-labelledby="hours-title" className="rounded-3xl border border-line bg-white p-7 shadow-soft">
              <h2 id="hours-title" className="flex items-center gap-2 text-lg font-extrabold">
                <Clock className="h-5 w-5 text-brand-dark" aria-hidden="true" /> Opening hours <DemoBadge>Demo</DemoBadge>
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                {siteConfig.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
                    <dt className="text-subtle">{h.days}</dt>
                    <dd className="font-semibold text-navy">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="map-title" className="overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
              <div
                role="img"
                aria-label="Map placeholder. No real location is shown."
                className="relative flex aspect-[16/10] items-center justify-center bg-sky"
                style={{
                  backgroundImage:
                    "linear-gradient(#d3e3f7 1px, transparent 1px), linear-gradient(90deg, #d3e3f7 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              >
                <span className="flex flex-col items-center gap-2 rounded-2xl bg-white/90 px-5 py-4 text-center shadow-soft">
                  <MapPin className="h-7 w-7 text-brand-dark" aria-hidden="true" />
                  <span className="text-sm font-bold text-navy">Map placeholder</span>
                </span>
              </div>
              <div className="p-6">
                <h2 id="map-title" className="font-display text-base font-extrabold text-navy">
                  Find us
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-subtle">{siteConfig.address.note} A real clinic would show an embedded map here.</p>
              </div>
            </section>

            <section className="rounded-3xl bg-navy p-7 text-white">
              <h2 className="text-lg font-extrabold !text-white">Quick question?</h2>
              <p className="mt-2 text-sm text-sky/85">Start a WhatsApp enquiry with a prefilled message.</p>
              <WhatsAppButton className="mt-5" message="Hello DENTORA, I have a quick question." />
            </section>
          </div>
        </div>
      </Section>
    </>
  );
}
