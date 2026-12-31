import { escapeHtml, getMailer, oneLine } from "../../../lib/mail";
import { handleEnquiry, trackingData } from "../../../lib/leads/enquiry";
import { referralSchema } from "../../../lib/leads/validate";

export async function POST(req) {
  return handleEnquiry(req, { schema: referralSchema, toLead, sendEmail });
}

// Name and email belong to the person who refers. Company and website belong to the referred business.
function toLead(data) {
  return {
    name: data.name,
    email: data.email,
    phone: data.phone,
    company: data.company,
    website: data.website,
    requirement: [
      data.message,
      data.contactName && `Contact at the business: ${data.contactName}`,
      data.contactEmail && `Their email: ${data.contactEmail}`,
    ]
      .filter(Boolean)
      .join("\n"),
    source: "referral",
    landingPath: data.landingPath || "/refer-and-earn",
    ...trackingData(data),
  };
}

async function sendEmail(data) {
  const { transporter, user } = getMailer();
  const rows = [
    ["Referred by", data.name],
    ["Their email", data.email],
    ["Their phone", data.phone],
    ["Referred business", data.company],
    ["Business website", data.website],
    ["Contact at the business", data.contactName],
    ["Contact email", data.contactEmail],
    ["What they need", data.message],
  ];
  await transporter.sendMail({
    from: `"Refer and Earn" <${user}>`,
    replyTo: data.email,
    to: user,
    subject: `New referral: ${oneLine(data.company)} from ${oneLine(data.name)}`,
    html: `<h2>New referral</h2>${rows.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value || "Not provided")}</p>`).join("")}`,
  });
}
