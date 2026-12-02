import type { ReactNode } from "react";
import { PageHero } from "./PageHero";
import { Container } from "./Layout";

export function LegalPage({
  title,
  intro,
  crumb,
  updated,
  children,
}: {
  title: string;
  intro: string;
  crumb: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={intro} crumbs={[{ label: crumb }]} />
      <section className="bg-canvas pb-24 pt-6">
        <Container>
          <div className="mx-auto max-w-3xl rounded-[2rem] border border-line bg-white p-7 shadow-soft sm:p-12 [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2:first-child]:mt-0 [&_li]:mt-2 [&_p]:mt-3 [&_p]:leading-relaxed [&_p]:text-subtle [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-subtle">
            <p className="!mt-0 rounded-2xl bg-mint/70 p-4 text-sm !text-mint-deep">
              <strong>Demo document.</strong> This is sample text for a fictional demo clinic. It is not legal advice; a real
              clinic must have its own policies reviewed by a qualified professional.
            </p>
            <p className="text-sm">Last updated: {updated}</p>
            {children}
          </div>
        </Container>
      </section>
    </>
  );
}
