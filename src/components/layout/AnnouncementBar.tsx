import Link from "next/link";
import { Clock, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AnnouncementBar() {
  return (
    <div className="bg-navy text-[0.8rem] text-sky">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-5 py-2 sm:justify-between sm:px-8">
        <p className="flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            <span className="hidden sm:inline">Open </span>
            {siteConfig.hours[0].short.replace("Mon–Fri", "Mon–Fri,")}
            <span className="ml-2 rounded bg-white/10 px-1.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider">Demo hours</span>
          </span>
        </p>
        <div className="flex items-center gap-5">
          <a href={siteConfig.contact.phone.href} className="hidden items-center gap-2 hover:text-white sm:flex">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {siteConfig.contact.phone.display}
            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider">Demo</span>
          </a>
          <Link href="/appointment" className="font-semibold text-white underline-offset-4 hover:underline">
            Book an appointment →
          </Link>
        </div>
      </div>
    </div>
  );
}
