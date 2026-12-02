import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: "Sample terms and conditions for using the DENTORA demo dental clinic website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      crumb="Terms & Conditions"
      updated="Demo version"
      intro="Plain-language sample terms for using this demonstration website."
    >
      <h2>1. Demonstration purposes</h2>
      <p>
        {siteConfig.legalName} is a fictional clinic created to demonstrate website design. Dentists, qualifications, patient
        stories, addresses, phone numbers and opening hours are sample content only.
      </p>
      <h2>2. No medical advice</h2>
      <p>
        Information on treatments is general and educational. It is not a diagnosis, treatment recommendation or substitute for
        advice from a qualified dental professional. Results of dental treatment vary and cannot be guaranteed.
      </p>
      <h2>3. Appointments</h2>
      <p>
        The appointment form is a demonstration. Submitting it does not request, book or confirm any real appointment.
      </p>
      <h2>4. Emergencies</h2>
      <p>If you have severe pain, swelling, bleeding or an injury, contact a local dentist or emergency service immediately.</p>
      <h2>5. Images and content</h2>
      <p>
        Photographs are free-to-use stock images or AI-generated images and are shown for illustration. They do not depict real
        patients or practitioners of this clinic.
      </p>
      <h2>6. Changes</h2>
      <p>These sample terms may change at any time. A real clinic should replace them with professionally reviewed terms.</p>
    </LegalPage>
  );
}
