/**
 * Backend integration points.
 *
 * This phase has no backend. Every function below simulates a request and
 * returns `demo: true`, so the UI can show an honest demo state. Replace the
 * bodies with real API calls (payments, auth, CRM, storage) later — the
 * component code does not need to change.
 */

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export type IntegrationResult = { ok: true; demo: boolean; message: string };

export class IntegrationError extends Error {}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function assertOnline() {
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    throw new IntegrationError("आप ऑफ़लाइन हैं। कृपया इंटरनेट कनेक्शन जाँचकर दोबारा प्रयास करें।");
  }
}

/** TODO(backend): POST to CRM / email service. */
export async function submitContactForm(payload: ContactPayload): Promise<IntegrationResult> {
  assertOnline();
  await wait(900);
  void payload;
  return {
    ok: true,
    demo: true,
    message: "डेमो मोड: आपका संदेश सत्यापित हो गया है, लेकिन अभी किसी सर्वर पर भेजा नहीं गया।",
  };
}

/** TODO(backend): create order with payment gateway and redirect to checkout. */
export async function startEnrollment(courseSlug: string): Promise<IntegrationResult> {
  void courseSlug;
  return {
    ok: true,
    demo: true,
    message: "ऑनलाइन भुगतान व नामांकन सेवा इस वेबसाइट पर अभी कनेक्ट नहीं है।",
  };
}

/** TODO(backend): authenticate against the student portal / LMS. */
export async function signIn(identifier: string, password: string): Promise<IntegrationResult> {
  assertOnline();
  await wait(700);
  void identifier;
  void password;
  return {
    ok: true,
    demo: true,
    message: "डेमो मोड: लॉगिन सेवा अभी इस वेबसाइट से जुड़ी नहीं है।",
  };
}
