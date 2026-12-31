import { escapeHtml, getMailer, oneLine } from "../../../lib/mail";
import { handleEnquiry, trackingData } from "../../../lib/leads/enquiry";
import { careerSchema } from "../../../lib/leads/validate";

export async function POST(req) {
  return handleEnquiry(req, { schema: careerSchema, toLead, sendEmail });
}

function toLead(data) {
  return {
    name: data.name,
    email: data.email,
    phone: data.phone,
    website: data.website,
    platform: data.area,
    requirement: [data.message, data.level && `Experience: ${data.level}`, data.place && `Lives in: ${data.place}`].filter(Boolean).join("\n"),
    source: "careers",
    landingPath: data.landingPath || "/careers",
    ...trackingData(data),
  };
}

async function sendEmail(data) {
  const { transporter, user } = getMailer();
  const rows = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Area", data.area],
    ["Experience", data.level],
    ["Lives in", data.place],
    ["CV or portfolio", data.website],
    ["Message", data.message],
  ];
  await transporter.sendMail({
    from: `"Careers" <${user}>`,
    replyTo: data.email,
    to: user,
    subject: `Career profile: ${oneLine(data.area)} - ${oneLine(data.name)}`,
    html: `<h2>New career profile</h2>${rows.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value || "Not provided")}</p>`).join("")}`,
  });
}
