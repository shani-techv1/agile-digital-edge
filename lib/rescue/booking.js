// NEXT_PUBLIC_BOOKING_URL is read when the site is built. Without it, every booking button
// opens the call request form. Setup: docs/ai-project-rescue/BOOKING-CONFIGURATION.md
export function parseBookingUrl(value) {
  let url;
  try {
    url = new URL(value || "");
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;

  // Google shows its appointment page inside another site only in this form. Short
  // calendar.app.google links can be opened but not embedded.
  if (url.hostname === "calendar.google.com" && url.pathname.startsWith("/calendar/appointments/")) {
    const embed = new URL(url);
    embed.searchParams.set("gv", "true");
    return { url: url.href, embedUrl: embed.href };
  }
  return { url: url.href, embedUrl: "" };
}

export const booking = parseBookingUrl(process.env.NEXT_PUBLIC_BOOKING_URL);
export const callLabel = booking ? "Schedule a Call" : "Request a Call";
export const CALL_PATH = "/ai-project-rescue/schedule-a-call";
