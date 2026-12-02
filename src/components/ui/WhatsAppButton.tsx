"use client";

import { useRef, useState } from "react";
import { Copy, Check, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, isWhatsAppConfigured } from "@/lib/whatsapp";
import { buttonClass, type ButtonSize, type ButtonVariant } from "./Button";
import { WhatsAppIcon } from "./Icons";

type Props = {
  message?: string;
  label?: string;
  variant?: ButtonVariant | "whatsapp";
  size?: ButtonSize;
  className?: string;
  /** Icon-only round floating variant */
  floating?: boolean;
};

/**
 * Opens a prefilled WhatsApp chat when a number is configured (src/config/site.ts).
 * Otherwise opens an accessible dialog explaining that this is a demo and shows the message.
 */
export function WhatsAppButton({
  message = siteConfig.whatsapp.defaultMessage,
  label = "Chat on WhatsApp",
  variant = "whatsapp",
  size = "md",
  className = "",
  floating = false,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const url = buildWhatsAppUrl(message);

  const classes = floating
    ? `inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#128C4A] text-white shadow-lift transition hover:scale-105 hover:bg-[#0f7a40] ${className}`
    : variant === "whatsapp"
      ? buttonClass("primary", size, `!bg-[#128C4A] hover:!bg-[#0f7a40] ${className}`)
      : buttonClass(variant, size, className);

  const content = (
    <>
      <WhatsAppIcon className={floating ? "h-7 w-7" : "h-5 w-5"} />
      {floating ? <span className="sr-only">{label}</span> : label}
    </>
  );

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (isWhatsAppConfigured && url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <>
      <button type="button" className={classes} onClick={() => dialogRef.current?.showModal()} aria-haspopup="dialog">
        {content}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="wa-demo-title"
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="m-auto w-[min(92vw,30rem)] rounded-3xl bg-white p-0 text-ink shadow-lift"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id="wa-demo-title" className="text-xl font-extrabold">
              WhatsApp is in demo mode
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="-m-2 rounded-full p-2 text-subtle hover:bg-canvas hover:text-navy"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-subtle">
            DENTORA is a fictional demo clinic, so no real WhatsApp number is configured ({siteConfig.whatsapp.placeholderDisplay}).
            A real clinic would open a chat with the message below pre-filled. To enable it, set{" "}
            <code className="rounded bg-canvas px-1 py-0.5 text-xs">NEXT_PUBLIC_WHATSAPP_NUMBER</code> (digits with country code).
          </p>
          <p className="mt-5 text-xs font-bold uppercase tracking-wider text-subtle">Prefilled message</p>
          <p className="mt-2 rounded-2xl bg-canvas p-4 text-sm leading-relaxed">{message}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={copyMessage} className={buttonClass("primary", "md")}>
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? "Copied" : "Copy message"}
            </button>
            <button type="button" onClick={() => dialogRef.current?.close()} className={buttonClass("outline", "md")}>
              Close
            </button>
          </div>
          <p role="status" className="sr-only">
            {copied ? "Message copied to clipboard" : ""}
          </p>
        </div>
      </dialog>
    </>
  );
}
