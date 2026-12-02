"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

/** Floating WhatsApp button and back-to-top control. */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-4 z-30 flex flex-col items-center gap-3 sm:bottom-7 sm:right-7">
      <button
        type="button"
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
        className={`flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-navy shadow-soft transition duration-300 hover:bg-sky ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>
      <WhatsAppButton floating label="Chat with DENTORA on WhatsApp" message="Hello DENTORA, I have a question about your dental services." />
    </div>
  );
}
