import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
};

/** Build consistent per-page metadata (canonical, Open Graph, Twitter). */
export function buildMetadata({ title, description, path, image, noIndex }: PageMeta): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const img = image ?? siteConfig.ogImage;
  const fullTitle = path === "/" ? title : `${title} | ${siteConfig.name}`;
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      siteName: siteConfig.legalName,
      locale: siteConfig.locale,
      url,
      title: fullTitle,
      description,
      images: [{ url: img, width: 1200, height: 900, alt: `${siteConfig.name} demo clinic` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [img],
    },
  };
}

/** Local business structured data. Only configured, accurate details are included; demo details are omitted. */
export function localBusinessJsonLd(): Record<string, unknown> {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.legalName,
    url: siteConfig.url,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
  };
  if (!siteConfig.isDemo) {
    data.telephone = siteConfig.contact.phone.display;
    data.email = siteConfig.contact.email;
    data.address = { "@type": "PostalAddress", streetAddress: siteConfig.address.lines.join(", ") };
  }
  return data;
}
