import { company } from "../../data/company";
import { escapeHtml, oneLine } from "../mail";
import { absoluteUrl } from "../seo";
import { CALL_PATH, booking } from "./booking";

export function internalEmail(lead) {
  const call = lead.schedulingStatus === "requested";
  const rows = [
    ["Reference", lead.reference],
    ["Call", call ? "Requested. Check the calendar, or reply to arrange a time" : "Not requested"],
    ["Preferred call time", lead.preferredTime],
    ["Time zone", lead.timezone],
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone or WhatsApp", lead.phone],
    ["Country", lead.country],
    ["Company", lead.company],
    ["Project", lead.projectType],
    ["Tools", lead.tools?.join(", ")],
    ["Problems", lead.problems?.join(", ")],
    ["Help wanted", lead.helpWanted],
    ["Timeframe", lead.timeline],
    ["Project link", lead.website],
    ["Screenshots", lead.screenshots?.length ? `${lead.screenshots.length}, stored in the admin area` : ""],
    ["Landing page", lead.landingPath],
    ["Campaign", [lead.utmSource, lead.utmMedium, lead.utmCampaign].filter(Boolean).join(" / ")],
  ].filter(([, value]) => value);

  return {
    subject: `New AI Project Rescue Enquiry — ${oneLine(lead.projectType || "Call request")}`,
    html: `
      <h2>New AI Project Rescue enquiry</h2>
      ${rows.map(([label, value]) => `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`).join("\n      ")}
      <hr />
      <p><strong>In the customer's words:</strong></p>
      <p style="white-space:pre-line">${escapeHtml(lead.requirement)}</p>
      ${lead.id ? `<p><a href="${absoluteUrl(`/admin/collections/leads/${lead.id}`)}">Open this enquiry in the admin area</a></p>` : "<p><strong>This enquiry could not be saved in the CMS. This email is the only copy.</strong></p>"}
    `,
  };
}

// The address is unverified, so the only visitor text in this email is a plain first name.
export function customerEmail(lead) {
  const first = String(lead.name).trim().split(/\s+/)[0];
  const greeting = /^[\p{L}\p{M}'’-]{2,30}$/u.test(first) ? first : "there";
  const wantsCall = lead.schedulingStatus === "requested";
  const link = booking ? absoluteUrl(CALL_PATH) : "";
  const next = wantsCall && !link ? "You asked us to call, so we will contact you to agree a time." : "";

  const paragraphs = [
    `Hi ${greeting},`,
    "Thank you for sharing your project with Agile Digital Edge.",
    "We've received your enquiry and the details of the issue you're experiencing.",
    "Our team will review the information and contact you regarding the appropriate next steps.",
    next,
    `Your reference number is ${lead.reference}.`,
    "Please don't send passwords, API keys or payment details by email. If we need access to something, we will agree a safe way first.",
    link ? "If you would prefer to discuss the issue directly, you can schedule a consultation using the link below." : "",
  ].filter(Boolean);
  const closing = ["Regards,", company.name];

  return {
    subject: "We've received your project details",
    text: [...paragraphs, link ? `Schedule a Consultation: ${link}` : "", closing.join("\n")].filter(Boolean).join("\n\n"),
    html: [
      ...paragraphs.map((text) => `<p>${escapeHtml(text)}</p>`),
      link ? `<p><a href="${escapeHtml(link)}">Schedule a Consultation</a></p>` : "",
      `<p>${closing.map(escapeHtml).join("<br />")}</p>`,
    ].join("\n"),
  };
}
