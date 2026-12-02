import Link from "next/link";

/** Original DENTORA mark: a rounded tooth form with a gentle smile arc. */
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="12" fill="#102A43" />
      <path
        d="M13.2 9.5c-3.1 0-5 2.4-5 5.5 0 3.5 1.7 5.6 2.3 9 .4 2.5.8 6.3 2.6 6.3 1.9 0 1.5-4.4 3.3-4.4h.2c1.8 0 1.4 4.4 3.3 4.4 1.8 0 2.2-3.8 2.6-6.3.6-3.4 2.3-5.5 2.3-9 0-3.1-1.9-5.5-5-5.5-2.3 0-3.2 1.2-6.4 1.2-.9 0-1.6-.2-2.2-.4z"
        fill="#fff"
        transform="translate(2.6 -1.4) scale(.9)"
      />
      <path d="M13.5 19.2c2 2.2 4.1 3.2 6.5 3.2s4.5-1 6.5-3.2" fill="none" stroke="#2F80ED" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="DENTORA — Dental & Smile Care, home"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span className={light ? "rounded-xl bg-white/10 p-0.5" : ""}>
        <LogoMark className="h-10 w-10 transition-transform duration-300 group-hover:-rotate-3" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.35rem] font-extrabold tracking-[0.14em] ${light ? "text-white" : "text-navy"}`}
        >
          DENTORA
        </span>
        <span
          className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em] ${light ? "text-sky" : "text-subtle"}`}
        >
          Dental &amp; Smile Care
        </span>
      </span>
    </Link>
  );
}
