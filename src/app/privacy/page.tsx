import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Sample privacy policy for the DENTORA demo website: what the demo forms collect and how data is handled.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      crumb="Privacy Policy"
      updated="Demo version"
      intro="How this demo website treats the information you type into its forms."
    >
      <h2>1. About this website</h2>
      <p>
        {siteConfig.legalName} is a fictional demo clinic website. It is not operated by a real dental practice, and nothing
        you submit is delivered to a real clinic.
      </p>
      <h2>2. Information the demo forms ask for</h2>
      <ul>
        <li>Appointment form: name, email, phone, preferred treatment, date, time and an optional message.</li>
        <li>Contact form: name, email, optional phone, subject and message.</li>
      </ul>
      <p>Please do not enter medical history, health conditions or other sensitive information.</p>
      <h2>3. What happens to your information</h2>
      <p>
        In this demo, form data is validated in your browser and by a demo endpoint, and is then discarded. It is not stored in a
        database, emailed or shared. A live version of the website would describe its actual processing here.
      </p>
      <h2>4. WhatsApp</h2>
      <p>
        If a WhatsApp number is configured, the WhatsApp buttons open a chat in WhatsApp with a prefilled message. WhatsApp
        handles that conversation under its own terms and privacy policy. Without a configured number, a demo notice is shown.
      </p>
      <h2>5. Cookies and analytics</h2>
      <p>This demo does not set analytics or advertising cookies.</p>
      <h2>6. Contact</h2>
      <p>
        Questions about this sample policy can be sent via the <Link href="/contact" className="font-semibold text-brand-dark underline">contact page</Link>
        {" "}(demo).
      </p>
    </LegalPage>
  );
}
