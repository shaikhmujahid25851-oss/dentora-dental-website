import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { buildMetadata } from "@/lib/seo";

export const metadata = {
  ...buildMetadata({
    title: "Page Not Found",
    description: "The page you are looking for could not be found.",
    path: "/404",
    noIndex: true,
  }),
};

export default function NotFound() {
  return (
    <section className="bg-gradient-to-b from-sky/70 to-canvas">
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="font-display text-7xl font-extrabold text-brand/30 sm:text-9xl" aria-hidden="true">
          404
        </p>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-5xl">This page isn&apos;t here.</h1>
        <p className="mt-5 max-w-md text-lg text-subtle">
          The page may have moved, or the address may be mistyped. Let&apos;s get you back to something healthy.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href="/treatments" variant="outline" size="lg">
            Browse treatments
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost" size="lg">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
