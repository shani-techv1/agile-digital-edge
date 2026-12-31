import { readStoredUtm } from "../seo/UtmCapture";
import { company } from "../../data/company";

// Sends an enquiry and returns { ok, data } or { ok: false, message, errors }.
export async function sendEnquiry(answers, { openedAt, screenshots = [] }) {
  const form = new FormData();
  form.set(
    "enquiry",
    JSON.stringify({
      ...answers,
      ...readStoredUtm(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
      elapsedMs: Math.round(performance.now() - openedAt),
    }),
  );
  screenshots.forEach((file) => form.append("screenshots", file));

  try {
    const response = await fetch("/api/project-rescue", { method: "POST", body: form });
    const data = await response.json().catch(() => ({}));
    if (response.ok) return { ok: true, data };
    return {
      ok: false,
      message: data.message || `We could not send your details. Please try again, or email ${company.email}.`,
      errors: data.errors || {},
    };
  } catch {
    return { ok: false, message: `We could not send your details. Check your connection, or email ${company.email}.`, errors: {} };
  }
}
