import { NextResponse } from "next/server";
import {
  validateAppointment,
  validateContact,
  toISODate,
  type AppointmentValues,
  type ContactValues,
} from "@/lib/validation";
import { treatments } from "@/data/treatments";

/**
 * Demo enquiry endpoint: validates input server-side and acknowledges it.
 * Nothing is stored or sent, and no appointment is created.
 * Replace the body of the success branch to integrate a real backend.
 */
export async function POST(request: Request) {
  let body: { type?: string; payload?: Record<string, unknown> };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const p = body.payload ?? {};
  const str = (k: string) => (typeof p[k] === "string" ? (p[k] as string) : "");

  if (body.type === "appointment") {
    const values: AppointmentValues = {
      fullName: str("fullName"),
      email: str("email"),
      phone: str("phone"),
      treatment: str("treatment"),
      date: str("date"),
      time: str("time"),
      message: str("message"),
      consent: p.consent === true,
    };
    // One-day tolerance so visitors in other time zones are not rejected.
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const errors = validateAppointment(values, toISODate(yesterday), new Date(Date.now() - 24 * 60 * 60 * 1000), [
      "not-sure",
      ...treatments.map((t) => t.slug),
    ]);
    if (Object.keys(errors).length) {
      return NextResponse.json({ ok: false, message: "Please check the highlighted fields.", errors }, { status: 422 });
    }
  } else if (body.type === "contact") {
    const values: ContactValues = {
      fullName: str("fullName"),
      email: str("email"),
      phone: str("phone"),
      subject: str("subject"),
      message: str("message"),
      consent: p.consent === true,
    };
    const errors = validateContact(values);
    if (Object.keys(errors).length) {
      return NextResponse.json({ ok: false, message: "Please check the highlighted fields.", errors }, { status: 422 });
    }
  } else {
    return NextResponse.json({ ok: false, message: "Unknown enquiry type." }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    demo: true,
    message: "Demo request validated. Nothing was stored or sent, and no appointment has been scheduled.",
  });
}
