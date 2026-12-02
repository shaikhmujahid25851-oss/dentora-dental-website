import { siteConfig } from "@/config/site";

/** Strip everything but digits from a configured WhatsApp number. */
export function normalizeWhatsAppNumber(raw: string): string {
  return raw.replace(/\D/g, "");
}

const digits = normalizeWhatsAppNumber(siteConfig.whatsapp.number);

/** A number counts as configured only when it is plausible and not a run of zeros. */
export const isWhatsAppConfigured = digits.length >= 8 && !/^0+$/.test(digits);

/** Returns a wa.me URL with a URL-safe prefilled message, or null when not configured. */
export function buildWhatsAppUrl(message: string): string | null {
  if (!isWhatsAppConfigured) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
