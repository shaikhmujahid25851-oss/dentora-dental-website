"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/Button";
import { mainNav } from "@/data/navigation";
import { treatments } from "@/data/treatments";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Body scroll lock, Escape to close and focus management for the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
      if (e.key === "Tab" && mobileRef.current) {
        const focusables = [
          menuButtonRef.current,
          ...Array.from(mobileRef.current.querySelectorAll<HTMLElement>("a[href], button")),
        ].filter(Boolean) as HTMLElement[];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  // Dropdown: close on outside click / Escape.
  useEffect(() => {
    if (!dropdownOpen) return;
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDropdownOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropdownOpen]);

  const closeAll = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled || menuOpen ? "border-line bg-white/95 shadow-soft backdrop-blur" : "border-transparent bg-canvas/90 backdrop-blur"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              const linkClass = `rounded-full px-4 py-2 text-[0.95rem] font-semibold transition-colors ${
                active ? "bg-sky text-navy" : "text-ink hover:bg-navy/5 hover:text-navy"
              }`;
              if (item.label === "Treatments") {
                return (
                  <li
                    key={item.href}
                    ref={dropdownRef}
                    className="relative flex items-center"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <Link href={item.href} className={`${linkClass} pr-1`} aria-current={active ? "page" : undefined} onClick={closeAll}>
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={dropdownOpen}
                      aria-controls="treatments-menu"
                      aria-label="Toggle treatments menu"
                      onClick={() => setDropdownOpen((v) => !v)}
                      className="-ml-1 rounded-full p-2 text-ink hover:bg-navy/5"
                    >
                      <ChevronDown className={`h-4 w-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                    <div
                      id="treatments-menu"
                      className={`absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3 transition duration-200 ${
                        dropdownOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"
                      }`}
                    >
                      <div className="rounded-3xl border border-line bg-white p-4 shadow-lift">
                        <ul className="grid grid-cols-2 gap-1">
                          {treatments.map((t) => (
                            <li key={t.slug}>
                              <Link
                                href={`/treatments/${t.slug}`}
                                onClick={closeAll}
                                className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-sky hover:text-navy"
                              >
                                {t.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href="/treatments"
                          onClick={closeAll}
                          className="mt-2 block rounded-xl bg-canvas px-3 py-2.5 text-sm font-semibold text-brand-dark hover:bg-sky"
                        >
                          View all treatments →
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass} aria-current={active ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/appointment" className={buttonClass("primary", "sm", "hidden sm:inline-flex lg:min-h-11 lg:px-6")}>
            Book Appointment
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full text-navy hover:bg-navy/5 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={mobileRef}
        className={`absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-white shadow-lift lg:hidden ${menuOpen ? "block" : "hidden"}`}
      >
        <nav aria-label="Mobile" className="mx-auto max-w-7xl px-5 pb-8 pt-4 sm:px-8">
          <ul className="divide-y divide-line">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeAll}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-14 items-center justify-between font-display text-lg font-bold ${active ? "text-brand-dark" : "text-navy"}`}
                  >
                    {item.label}
                    <span aria-hidden="true" className="text-muted">→</span>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href="/gallery" onClick={closeAll} className="flex min-h-14 items-center font-display text-lg font-bold text-navy">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/faqs" onClick={closeAll} className="flex min-h-14 items-center font-display text-lg font-bold text-navy">
                FAQs
              </Link>
            </li>
          </ul>
          <Link href="/appointment" onClick={closeAll} className={buttonClass("primary", "lg", "mt-6 w-full")}>
            Book Appointment
          </Link>
        </nav>
      </div>
    </header>
  );
}
