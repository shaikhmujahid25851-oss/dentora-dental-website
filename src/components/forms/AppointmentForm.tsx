"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { CalendarCheck, Info, Loader2, AlertTriangle } from "lucide-react";
import { treatments } from "@/data/treatments";
import { siteConfig } from "@/config/site";
import { submitEnquiry } from "@/lib/enquiries";
import {
  TIME_SLOTS,
  formatSlot,
  todayISO,
  validateAppointment,
  validateDate,
  validateEmail,
  validateName,
  validatePhone,
  validateTime,
  type AppointmentErrors,
  type AppointmentValues,
} from "@/lib/validation";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ConsentCheckbox, Field, describedBy, inputClass } from "./FormControls";

type Status = "idle" | "submitting" | "success" | "error";

const FIELD_ORDER: (keyof AppointmentValues)[] = ["fullName", "email", "phone", "treatment", "date", "time", "message", "consent"];

const initial: AppointmentValues = {
  fullName: "",
  email: "",
  phone: "",
  treatment: "",
  date: "",
  time: "",
  message: "",
  consent: false,
};

export function AppointmentForm({ defaultTreatment = "" }: { defaultTreatment?: string }) {
  const validDefault = defaultTreatment === "not-sure" || treatments.some((t) => t.slug === defaultTreatment) ? defaultTreatment : "";
  const [values, setValues] = useState<AppointmentValues>({ ...initial, treatment: validDefault });
  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  // "" on the server / during hydration, today's local date on the client (avoids hydration mismatch).
  const minDate = useSyncExternalStore(
    () => () => {},
    () => todayISO(),
    () => "",
  );
  const headingRef = useRef<HTMLHeadingElement>(null);

  function setField<K extends keyof AppointmentValues>(key: K, value: AppointmentValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  /** Validate a single field on blur for early, clear feedback. */
  function blurValidate(key: keyof AppointmentValues) {
    const min = minDate || todayISO();
    const map: Partial<Record<keyof AppointmentValues, string | undefined>> = {
      fullName: validateName(values.fullName),
      email: validateEmail(values.email),
      phone: validatePhone(values.phone),
      date: validateDate(values.date, min),
      time: values.time ? validateTime(values.time, values.date) : undefined,
    };
    if (key in map) setErrors((e) => ({ ...e, [key]: map[key] }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const found = validateAppointment(values, minDate || todayISO(), new Date(), ["not-sure", ...treatments.map((t) => t.slug)]);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((k) => found[k]);
    if (firstInvalid) {
      document.getElementById(`appt-${firstInvalid}`)?.focus();
      return;
    }
    setStatus("submitting");
    setServerMessage("");
    const result = await submitEnquiry("appointment", { ...values });
    if (result.ok) {
      setStatus("success");
      window.setTimeout(() => headingRef.current?.focus(), 50);
    } else {
      if (result.errors) setErrors(result.errors as AppointmentErrors);
      setServerMessage(result.message);
      setStatus("error");
    }
  }

  const treatmentLabel =
    values.treatment === "not-sure"
      ? "a general check-up / not sure yet"
      : (treatments.find((t) => t.slug === values.treatment)?.name ?? "a consultation");
  const dateLabel = values.date
    ? new Date(`${values.date}T00:00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : "";
  const whatsappMessage = `Hello DENTORA, my name is ${values.fullName.trim()}. I would like to ask about ${treatmentLabel}, ideally on ${dateLabel} around ${values.time ? formatSlot(values.time) : "a suitable time"}. Could you let me know what is available? (Sent from the DENTORA demo website.)`;

  if (status === "success") {
    return (
      <div className="rounded-[2rem] border border-line bg-white p-7 shadow-lift sm:p-10" role="status">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-mint-deep">
          <CalendarCheck className="h-7 w-7" aria-hidden="true" />
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="mt-6 text-3xl font-extrabold outline-none">
          Demo request received
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-subtle">
          Thank you, {values.fullName.trim().split(" ")[0]}. Your details passed validation, but{" "}
          <strong className="text-navy">this is a demo website</strong>: nothing was stored or sent, and{" "}
          <strong className="text-navy">no appointment has been booked or confirmed.</strong>
        </p>
        <dl className="mt-7 grid gap-4 rounded-2xl bg-canvas p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-subtle">Treatment</dt>
            <dd className="mt-0.5 font-semibold capitalize text-navy">{treatmentLabel}</dd>
          </div>
          <div>
            <dt className="font-semibold text-subtle">Preferred date &amp; time</dt>
            <dd className="mt-0.5 font-semibold text-navy">
              {dateLabel}, {formatSlot(values.time)}
            </dd>
          </div>
        </dl>
        <p className="mt-6 flex gap-2 text-sm text-subtle">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          In a real clinic you could now continue the conversation on WhatsApp. The button below opens a pre-filled enquiry
          (or a demo notice if no number is configured).
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <WhatsAppButton message={whatsappMessage} label="Send WhatsApp enquiry" />
          <button
            type="button"
            className={buttonClass("outline")}
            onClick={() => {
              setStatus("idle");
              setValues({ ...initial, treatment: validDefault });
              setErrors({});
            }}
          >
            Start a new request
          </button>
        </div>
      </div>
    );
  }

  const errorList = FIELD_ORDER.filter((k) => errors[k]);

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Appointment request form"
      className="rounded-[2rem] border border-line bg-white p-6 shadow-lift sm:p-10"
    >
      <p className="mb-6 flex gap-2.5 rounded-2xl bg-mint/70 p-4 text-sm leading-relaxed text-mint-deep">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          <strong>Demo form.</strong> {siteConfig.name} is a fictional clinic. Submitting this form does not book a real
          appointment. Please don&apos;t include medical history or sensitive health details.
        </span>
      </p>

      {(errorList.length > 0 || status === "error") && (
        <div role="alert" className="mb-6 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">
              {status === "error" && serverMessage ? serverMessage : `Please fix ${errorList.length} field${errorList.length === 1 ? "" : "s"} below.`}
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="appt-fullName" label="Full name" required error={errors.fullName}>
          <input
            id="appt-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            maxLength={80}
            value={values.fullName}
            onChange={(e) => setField("fullName", e.target.value)}
            onBlur={() => blurValidate("fullName")}
            className={inputClass(!!errors.fullName)}
            placeholder="Jane Doe"
            {...describedBy("appt-fullName", errors.fullName)}
          />
        </Field>
        <Field id="appt-email" label="Email" required error={errors.email}>
          <input
            id="appt-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
            onBlur={() => blurValidate("email")}
            className={inputClass(!!errors.email)}
            placeholder="name@example.com"
            {...describedBy("appt-email", errors.email)}
          />
        </Field>
        <Field id="appt-phone" label="Phone number" required error={errors.phone}>
          <input
            id="appt-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(e) => setField("phone", e.target.value)}
            onBlur={() => blurValidate("phone")}
            className={inputClass(!!errors.phone)}
            placeholder="+44 20 0000 0000"
            {...describedBy("appt-phone", errors.phone)}
          />
        </Field>
        <Field id="appt-treatment" label="Preferred treatment" required error={errors.treatment}>
          <select
            id="appt-treatment"
            name="treatment"
            value={values.treatment}
            onChange={(e) => setField("treatment", e.target.value)}
            className={inputClass(!!errors.treatment)}
            {...describedBy("appt-treatment", errors.treatment)}
          >
            <option value="">Select a treatment…</option>
            <option value="not-sure">General check-up / not sure yet</option>
            {treatments.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.name}
              </option>
            ))}
          </select>
        </Field>
        <Field id="appt-date" label="Preferred date" required error={errors.date} hint="Closed on Sundays (demo hours).">
          <input
            id="appt-date"
            name="date"
            type="date"
            min={minDate || undefined}
            value={values.date}
            onChange={(e) => setField("date", e.target.value)}
            onBlur={() => blurValidate("date")}
            className={inputClass(!!errors.date)}
            {...describedBy("appt-date", errors.date, true)}
          />
        </Field>
        <Field id="appt-time" label="Preferred time" required error={errors.time}>
          <select
            id="appt-time"
            name="time"
            value={values.time}
            onChange={(e) => setField("time", e.target.value)}
            onBlur={() => blurValidate("time")}
            className={inputClass(!!errors.time)}
            {...describedBy("appt-time", errors.time)}
          >
            <option value="">Select a time…</option>
            {TIME_SLOTS.map((s) => (
              <option key={s} value={s}>
                {formatSlot(s)}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id="appt-message"
          label="Message"
          optional
          error={errors.message}
          hint={`${values.message.length}/500 — please don't share medical history.`}
          className="sm:col-span-2"
        >
          <textarea
            id="appt-message"
            name="message"
            rows={4}
            maxLength={500}
            value={values.message}
            onChange={(e) => setField("message", e.target.value)}
            className={`${inputClass(!!errors.message)} resize-y`}
            placeholder="Anything we should know about scheduling or your visit?"
            {...describedBy("appt-message", errors.message, true)}
          />
        </Field>
      </div>

      <div className="mt-6">
        <ConsentCheckbox id="appt-consent" checked={values.consent} onChange={(v) => setField("consent", v)} error={errors.consent}>
          I understand this is a demo and agree to my details being used to respond to this enquiry, as described in the{" "}
          <Link href="/privacy" className="font-semibold text-brand-dark underline underline-offset-2">
            Privacy Policy
          </Link>
          . <span aria-hidden="true" className="text-red-700">*</span>
        </ConsentCheckbox>
      </div>

      <button type="submit" disabled={status === "submitting"} className={buttonClass("primary", "lg", "mt-8 w-full sm:w-auto")}>
        {status === "submitting" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          "Request appointment"
        )}
      </button>
      <p role="status" aria-live="polite" className="sr-only">
        {status === "submitting" ? "Sending your request" : ""}
      </p>
    </form>
  );
}
