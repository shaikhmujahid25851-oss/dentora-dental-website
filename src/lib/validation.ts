/** Shared validation (used by client forms and the /api/enquiries route). */

export type Errors<K extends string> = Partial<Record<K, string>>;

export const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
] as const;

export function formatSlot(slot: string): string {
  const [h, m] = slot.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayISO(): string {
  return toISODate(new Date());
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s().-]{7,22}$/;

export function validateName(value: string): string | undefined {
  const v = value.trim();
  if (!v) return "Please enter your full name.";
  if (v.length < 2) return "Your name looks too short.";
  if (v.length > 80) return "Please keep your name under 80 characters.";
  return undefined;
}

export function validateEmail(value: string): string | undefined {
  const v = value.trim();
  if (!v) return "Please enter your email address.";
  if (!EMAIL_RE.test(v) || v.length > 120) return "Please enter a valid email, e.g. name@example.com.";
  return undefined;
}

export function validatePhone(value: string, required = true): string | undefined {
  const v = value.trim();
  if (!v) return required ? "Please enter a phone number." : undefined;
  const count = v.replace(/\D/g, "").length;
  if (!PHONE_RE.test(v) || count < 7 || count > 15) {
    return "Please enter a valid phone number (7–15 digits, e.g. +44 20 0000 0000).";
  }
  return undefined;
}

export function validateDate(value: string, minISO: string): string | undefined {
  if (!value) return "Please choose a preferred date.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "Please enter a valid date.";
  const [y, m, d] = value.split("-").map(Number);
  const parsed = new Date(y, m - 1, d);
  if (parsed.getFullYear() !== y || parsed.getMonth() !== m - 1 || parsed.getDate() !== d) {
    return "Please enter a valid date.";
  }
  if (value < minISO) return "Please choose today or a future date.";
  if (parsed.getDay() === 0) return "The clinic is closed on Sundays (demo hours). Please choose another day.";
  return undefined;
}

export function validateTime(value: string, date: string, now: Date = new Date()): string | undefined {
  if (!value) return "Please choose a preferred time.";
  if (!(TIME_SLOTS as readonly string[]).includes(value)) return "Please choose a time from the list.";
  if (date === toISODate(now)) {
    const [h, m] = value.split(":").map(Number);
    if (h * 60 + m <= now.getHours() * 60 + now.getMinutes()) {
      return "That time has already passed today. Please choose a later time.";
    }
  }
  return undefined;
}

export type AppointmentValues = {
  fullName: string;
  email: string;
  phone: string;
  treatment: string;
  date: string;
  time: string;
  message: string;
  consent: boolean;
};

export type AppointmentErrors = Errors<keyof AppointmentValues>;

export function validateAppointment(
  v: AppointmentValues,
  minISO: string,
  now?: Date,
  validTreatments?: readonly string[],
): AppointmentErrors {
  const errors: AppointmentErrors = {
    fullName: validateName(v.fullName),
    email: validateEmail(v.email),
    phone: validatePhone(v.phone),
    treatment: !v.treatment
      ? "Please choose a preferred treatment."
      : validTreatments && !validTreatments.includes(v.treatment)
        ? "Please choose a treatment from the list."
        : undefined,
    date: validateDate(v.date, minISO),
    message: v.message.length > 500 ? "Please keep your message under 500 characters." : undefined,
    consent: v.consent ? undefined : "Please confirm you agree before sending your request.",
  };
  errors.time = validateTime(v.time, v.date, now);
  return stripUndefined(errors);
}

export type ContactValues = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
};

export type ContactErrors = Errors<keyof ContactValues>;

export const CONTACT_SUBJECTS = [
  "General enquiry",
  "Treatment information",
  "Appointment question",
  "Payments & insurance",
  "Feedback",
] as const;

export function validateContact(v: ContactValues): ContactErrors {
  const msg = v.message.trim();
  return stripUndefined({
    fullName: validateName(v.fullName),
    email: validateEmail(v.email),
    phone: validatePhone(v.phone, false),
    subject: (CONTACT_SUBJECTS as readonly string[]).includes(v.subject) ? undefined : "Please choose a subject.",
    message: !msg
      ? "Please write a short message."
      : msg.length < 10
        ? "Please add a little more detail (at least 10 characters)."
        : msg.length > 1000
          ? "Please keep your message under 1000 characters."
          : undefined,
    consent: v.consent ? undefined : "Please confirm you agree before sending your message.",
  } as ContactErrors);
}

function stripUndefined<T extends Record<string, string | undefined>>(obj: T): T {
  const out: Record<string, string> = {};
  for (const [k, val] of Object.entries(obj)) if (val) out[k] = val;
  return out as T;
}
