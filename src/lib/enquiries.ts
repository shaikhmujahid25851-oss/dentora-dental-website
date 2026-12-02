/**
 * Client-side submission helper. It posts to /api/enquiries, which currently only validates
 * the payload and returns a demo response. Swap the route handler for a real backend
 * (email, CRM, booking system) without changing the forms.
 */
export type EnquiryType = "appointment" | "contact";

export type EnquiryResult =
  | { ok: true; demo: boolean; message: string }
  | { ok: false; message: string; errors?: Record<string, string> };

export async function submitEnquiry(type: EnquiryType, payload: Record<string, unknown>): Promise<EnquiryResult> {
  try {
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, payload }),
    });
    const data = (await res.json().catch(() => null)) as EnquiryResult | null;
    if (!data) return { ok: false, message: "Unexpected response. Please try again." };
    return data;
  } catch {
    return { ok: false, message: "We couldn't reach the server. Please check your connection and try again." };
  }
}
