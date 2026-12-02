import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { footerNav } from "@/data/navigation";
import { treatments } from "@/data/treatments";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/Icons";

const linkClass = "text-sky/80 transition-colors hover:text-white";
const demoTag = (
  <span className="ml-1.5 rounded bg-white/10 px-1.5 py-0.5 text-[0.62rem] font-bold uppercase tracking-wider text-sky">Demo</span>
);

export function Footer() {
  return (
    <footer className="bg-navy text-sky/90">
      <div className="mx-auto w-full max-w-7xl px-5 pb-8 pt-16 sm:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.8fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-sm leading-relaxed text-sky/80">
              {siteConfig.tagline} DENTORA is a fictional demo clinic that illustrates comfortable, modern, patient-focused dental care.
            </p>
            <ul className="mt-6 flex gap-3" aria-label="Social media (demo links)">
              {siteConfig.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-navy"
                  >
                    <SocialIcon name={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="!font-sans text-sm font-bold uppercase tracking-[0.18em] !text-white">Explore</h2>
            <ul className="mt-5 space-y-3">
              {footerNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Treatments">
            <h2 className="!font-sans text-sm font-bold uppercase tracking-[0.18em] !text-white">Treatments</h2>
            <ul className="mt-5 space-y-3">
              {treatments.slice(0, 8).map((t) => (
                <li key={t.slug}>
                  <Link href={`/treatments/${t.slug}`} className={linkClass}>
                    {t.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/treatments" className="font-semibold text-white hover:underline">
                  All treatments →
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="!font-sans text-sm font-bold uppercase tracking-[0.18em] !text-white">Visit &amp; contact</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <address className="not-italic">
                  {siteConfig.address.lines.join(", ")}
                  {demoTag}
                </address>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  <a href={siteConfig.contact.phone.href} className={linkClass}>
                    {siteConfig.contact.phone.display}
                  </a>
                  {demoTag}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  <a href={`mailto:${siteConfig.contact.email}`} className={linkClass}>
                    {siteConfig.contact.email}
                  </a>
                  {demoTag}
                </span>
              </li>
            </ul>
            <h3 className="mt-7 !font-sans text-sm font-bold uppercase tracking-[0.18em] !text-white">
              Opening hours {demoTag}
            </h3>
            <dl className="mt-3 space-y-1.5 text-sm">
              {siteConfig.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt>{h.days}</dt>
                  <dd className="text-white">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-14 rounded-2xl bg-white/5 p-5 text-sm leading-relaxed text-sky/80">
          <strong className="text-white">Demo notice:</strong> {siteConfig.demoNotice} Photography is sourced from
          Pexels (free licence) and AI-generated images; no real patients or practitioners are represented. Content on this
          site is general information and not medical advice.
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. Fictional demo website.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={linkClass}>
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
