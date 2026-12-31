import { escapeHtml, getMailer, oneLine } from "../../../lib/mail";
import { handleEnquiry, trackingData } from "../../../lib/leads/enquiry";
import { whiteLabelLeadSchema } from "../../../lib/leads/validate";

export async function POST(req) {
  return handleEnquiry(req, { schema: whiteLabelLeadSchema, toLead, sendEmail });
}

function toLead(data) {
  return {
    name: data.name,
    email: data.email,
    company: data.company,
    country: data.country,
    platform: data.services.join(", "),
    requirement: [data.message, data.teamSize && `Team size: ${data.teamSize}`].filter(Boolean).join("\n"),
    source: "white-label",
    landingPath: data.landingPath || "/white-label-software-developer",
    ...trackingData(data),
  };
}

async function sendEmail(data) {
  const { transporter, user } = getMailer();
  await transporter.sendMail({
    from: `"Partnership Application" <${user}>`,
    replyTo: data.email,
    to: user,
    subject: `New White Label Partnership Inquiry from ${oneLine(data.name)}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
        <h2 style="color: #007bff;">New White Label Partnership Application</h2>
        <p><strong>Full Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Work Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Company:</strong> ${escapeHtml(data.company)}</p>
        <p><strong>Country:</strong> ${escapeHtml(data.country || "Not specified")}</p>
        <p><strong>Team Size:</strong> ${escapeHtml(data.teamSize || "Not specified")}</p>
        <p><strong>Services Interested In:</strong> ${escapeHtml(data.services.join(", ") || "None selected")}</p>
        <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
        <p><strong>Message / Project Details:</strong></p>
        <p style="background: #f8f9fa; padding: 15px; border-radius: 5px;">${escapeHtml(data.message)}</p>
      </div>
    `,
  });
}
