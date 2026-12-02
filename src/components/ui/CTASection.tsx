import { ButtonLink } from "./Button";
import { Container } from "./Layout";
import { WhatsAppButton } from "./WhatsAppButton";

type Props = {
  title?: string;
  description?: string;
  whatsappMessage?: string;
};

export function CTASection({
  title = "Ready to Make Time for Your Smile?",
  description = "Request a demo appointment, or send us a message. A real clinic would reply to help you find a time that suits you.",
  whatsappMessage,
}: Props) {
  return (
    <section aria-labelledby="cta-title" className="bg-canvas pb-20 sm:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-center shadow-lift sm:px-12 sm:py-20">
          <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand/25 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-mint/20 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 id="cta-title" className="text-3xl font-extrabold !text-white sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mt-5 text-lg text-sky/90">{description}</p>
            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/appointment" variant="light" size="lg">
                Book an Appointment
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="ghost"
                size="lg"
                className="border border-white/30 !text-white hover:!bg-white/10"
              >
                Contact Our Team
              </ButtonLink>
              <WhatsAppButton message={whatsappMessage} size="lg" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
