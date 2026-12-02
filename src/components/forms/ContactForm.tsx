"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import { submitEnquiry } from "@/lib/enquiries";
import {
  CONTACT_SUBJECTS,
  validateContact,
  validateEmail,
  validateName,
  validatePhone,
  type ContactErrors,
  type ContactValues,
} from "@/lib/validation";
import { buttonClass } from "@/components/ui/Button";
import { ConsentCheckbox, Field, describedBy, inputClass } from "./FormControls";

const initial: ContactValues = { fullName: "", email: "", phone: "", subject: "General enquiry", message: "", consent: false };
const ORDER: (keyof ContactValues)[] = ["fullName", "email", "phone", "subject", "message", "consent"];

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(initial);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const successRef = useRef<HTMLHeadingElement>(null);

  function setField<K extends keyof ContactValues>(key: K, value: ContactValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function blurValidate(key: keyof ContactValues) {
    const map: Partial<Record<keyof ContactValues, string | undefined>> = {
      fullName: validateName(values.fullName),
      email: validateEmail(values.email),
      phone: validatePhone(values.phone, false),
    };
    if (key in map) setErrors((e) => ({ ...e, [key]: map[key] }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const found = validateContact(values);
    setErrors(found);
    const first = ORDER.find((k) => found[k]);
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setStatus("submitting");
    const result = await submitEnquiry("contact", { ...values });
    if (result.ok) {
      setStatus("success");
      window.setTimeout(() => successRef.current?.focus(), 50);
    } else {
      if (result.errors) setErrors(result.errors as ContactErrors);
      setServerMessage(result.message);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-[2rem] border border-line bg-white p-7 shadow-lift sm:p-10">
        <CheckCircle2 className="h-10 w-10 text-mint-deep" aria-hidden="true" />
        <h2 ref={successRef} tabIndex={-1} className="mt-5 text-2xl font-extrabold outline-none">
          Demo message validated
        </h2>
        <p className="mt-3 leading-relaxed text-subtle">
          Thank you, {values.fullName.trim().split(" ")[0]}. This is a demo website, so your message was{" "}
          <strong className="text-navy">not stored or sent</strong> to a real clinic. In a live version, the team would reply
          by email or phone.
        </p>
        <button
          type="button"
          className={buttonClass("outline", "md", "mt-6")}
          onClick={() => {
            setValues(initial);
            setErrors({});
            setStatus("idle");
          }}
        >
          Write another message
        </button>
      </div>
    );
  }

  const count = ORDER.filter((k) => errors[k]).length;

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form" className="rounded-[2rem] border border-line bg-white p-6 shadow-lift sm:p-10">
      <h2 className="text-2xl font-extrabold">Send us a message</h2>
      <p className="mt-2 text-sm text-subtle">Demo form — messages are validated but not delivered. Please don&apos;t share medical details.</p>

      {(count > 0 || status === "error") && (
        <div role="alert" className="mt-6 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {status === "error" && serverMessage ? serverMessage : `Please fix ${count} field${count === 1 ? "" : "s"} below.`}
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="contact-fullName" label="Full name" required error={errors.fullName}>
          <input
            id="contact-fullName"
            type="text"
            autoComplete="name"
            maxLength={80}
            value={values.fullName}
            onChange={(e) => setField("fullName", e.target.value)}
            onBlur={() => blurValidate("fullName")}
            className={inputClass(!!errors.fullName)}
            {...describedBy("contact-fullName", errors.fullName)}
          />
        </Field>
        <Field id="contact-email" label="Email" required error={errors.email}>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            onBlur={() => blurValidate("email")}
            className={inputClass(!!errors.email)}
            {...describedBy("contact-email", errors.email)}
          />
        </Field>
        <Field id="contact-phone" label="Phone" optional error={errors.phone}>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => setField("phone", e.target.value)}
            onBlur={() => blurValidate("phone")}
            className={inputClass(!!errors.phone)}
            {...describedBy("contact-phone", errors.phone)}
          />
        </Field>
        <Field id="contact-subject" label="Subject" required error={errors.subject}>
          <select
            id="contact-subject"
            value={values.subject}
            onChange={(e) => setField("subject", e.target.value)}
            className={inputClass(!!errors.subject)}
            {...describedBy("contact-subject", errors.subject)}
          >
            {CONTACT_SUBJECTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field id="contact-message" label="Message" required error={errors.message} className="sm:col-span-2">
          <textarea
            id="contact-message"
            rows={5}
            maxLength={1000}
            value={values.message}
            onChange={(e) => setField("message", e.target.value)}
            className={`${inputClass(!!errors.message)} resize-y`}
            {...describedBy("contact-message", errors.message)}
          />
        </Field>
      </div>

      <div className="mt-6">
        <ConsentCheckbox id="contact-consent" checked={values.consent} onChange={(v) => setField("consent", v)} error={errors.consent}>
          I understand this is a demo and agree to my details being used to respond to this message, as described in the{" "}
          <Link href="/privacy" className="font-semibold text-brand-dark underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </ConsentCheckbox>
      </div>

      <button type="submit" disabled={status === "submitting"} className={buttonClass("primary", "lg", "mt-8 w-full sm:w-auto")}>
        {status === "submitting" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          "Send message"
        )}
      </button>
    </form>
  );
}
