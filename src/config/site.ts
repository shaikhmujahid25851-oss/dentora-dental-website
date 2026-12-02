/**
 * Central DENTORA site configuration.
 * Replace the demo values below (and set the env variables) when adapting this
 * template for a real clinic. Everything marked "demo" is fictional.
 */
export const siteConfig = {
  name: "DENTORA",
  legalName: "DENTORA — Dental & Smile Care",
  tagline: "Confident Smiles. Thoughtful Care.",
  description:
    "DENTORA is a fictional demo dental clinic website showcasing comfortable, modern dental care, treatment guides, dentist profiles and an appointment request experience.",
  /** Change via NEXT_PUBLIC_SITE_URL to switch the canonical domain. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://dentora.example").replace(/\/$/, ""),
  locale: "en_US",

  /** When true, all contact details are shown with demo labels and are left out of structured data. */
  isDemo: true,
  demoNotice:
    "DENTORA is a fictional demo clinic. All dentists, stories, contact details and addresses on this website are sample content.",

  contact: {
    email: "hello@dentora.example",
    phone: { display: "+00 000 000 0000", href: "tel:+000000000000" },
  },

  whatsapp: {
    /**
     * Digits only, with country code (e.g. 447700900123). Leave empty to show a
     * demo notice instead of opening WhatsApp. Set NEXT_PUBLIC_WHATSAPP_NUMBER.
     */
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
    placeholderDisplay: "+00 000 000 0000 (demo placeholder)",
    defaultMessage: "Hello DENTORA, I would like to ask about a dental appointment.",
  },

  address: {
    lines: ["123 Sample Street", "Demo City, 00000"],
    note: "Placeholder address — DENTORA is not a real clinic.",
  },

  hours: [
    { days: "Monday – Friday", time: "8:30 am – 6:00 pm", short: "Mon–Fri 8:30–18:00" },
    { days: "Saturday", time: "9:00 am – 2:00 pm", short: "Sat 9:00–14:00" },
    { days: "Sunday", time: "Closed", short: "Sun closed" },
  ],

  /** Placeholder social links pointing to the platform homepages. Replace with real profiles. */
  social: [
    { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
    { label: "Facebook", href: "https://www.facebook.com/", icon: "facebook" },
    { label: "YouTube", href: "https://www.youtube.com/", icon: "youtube" },
  ],

  ogImage: "/images/hero.jpg",
} as const;

export type SiteConfig = typeof siteConfig;
