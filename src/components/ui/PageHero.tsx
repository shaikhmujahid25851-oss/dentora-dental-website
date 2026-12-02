import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import type { Img } from "@/data/images";
import { Container } from "./Layout";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-subtle">
        <li>
          <Link href="/" className="hover:text-navy hover:underline">
            Home
          </Link>
        </li>
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            {c.href && i < items.length - 1 ? (
              <Link href={c.href} className="hover:text-navy hover:underline">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-navy">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  image?: Img;
  imagePosition?: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, description, crumbs, image, imagePosition, children }: Props) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky/70 to-canvas">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-mint/70 blur-2xl" />
      <Container className="relative py-14 sm:py-20 lg:py-24">
        <div className={image ? "grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]" : ""}>
          <div className="max-w-2xl animate-fade-up">
            {crumbs && <Breadcrumbs items={crumbs} />}
            {eyebrow && (
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-dark">{eyebrow}</p>
            )}
            <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
            {description && <p className="mt-6 text-lg leading-relaxed text-subtle">{description}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </div>
          {image && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-white shadow-lift ring-1 ring-line sm:aspect-[5/4]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
                style={imagePosition ? { objectPosition: imagePosition } : undefined}
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
