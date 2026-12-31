import { escapeHtml, getMailer, oneLine } from "../../../lib/mail";
import { handleEnquiry, trackingData } from "../../../lib/leads/enquiry";
import { contactLeadSchema } from "../../../lib/leads/validate";

export async function POST(req) {
  return handleEnquiry(req, { schema: contactLeadSchema, toLead, sendEmail });
}

function toLead(data) {
  return {
    name: data.name,
    email: data.email,
    company: data.company,
    website: data.website,
    country: data.country,
    platform: data.service,
    requirement: [
      data.message,
      data.budget && `Budget: ${data.budget}`,
      data.timeline && `Timeline: ${data.timeline}`,
      data.phone && `Phone: ${data.phone}`,
      `SMS consent: ${data.consent ? "Yes" : "No"}`,
    ]
      .filter(Boolean)
      .join("\n"),
    source: "contact",
    landingPath: data.landingPath || "/contact",
    ...trackingData(data),
  };
}

async function sendEmail(data) {
  const { transporter, user } = getMailer();
  await transporter.sendMail({
    from: `"Website Inquiry" <${user}>`,
    replyTo: data.email,
    to: user,
    cc: "shani@agiledigitaledge.com",
    subject: `New Project Inquiry from ${oneLine(data.name)} - ${oneLine(data.service || "General")}`,
    html: `
      <h3>New Project Inquiry</h3>
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Company:</strong> ${escapeHtml(data.company || "Not provided")}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(data.phone || "Not provided")}</p>
      <p><strong>Website:</strong> ${escapeHtml(data.website || "Not provided")}</p>
      <p><strong>Country:</strong> ${escapeHtml(data.country || "Not provided")}</p>
      <p><strong>SMS consent:</strong> ${data.consent ? "Yes" : "No"}</p>
      <p><strong>Service Interest:</strong> ${escapeHtml(data.service || "Not specified")}</p>
      <p><strong>Budget Range:</strong> ${escapeHtml(data.budget || "Not specified")}</p>
      <p><strong>Timeline:</strong> ${escapeHtml(data.timeline || "Not specified")}</p>
      <hr />
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(data.message)}</p>
    `,
  });
}
