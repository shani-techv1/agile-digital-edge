import { handleEnquiry, reject, trackingData } from "../../../lib/leads/enquiry";
import { TOO_FAST, sentTooFast } from "../../../lib/leads/guard";
import { submitLead } from "../../../lib/leads/submitLead";
import { auditLeadSchema } from "../../../lib/leads/validate";

export async function POST(req) {
  const body = await req.json().catch(() => null);
  if (body && !body.website_hp && sentTooFast(body)) return reject(TOO_FAST.message, TOO_FAST);
  return handleEnquiry(req, { body: body ?? "", schema: auditLeadSchema, toLead, sendEmail: submitLead });
}

function toLead(data) {
  return {
    name: data.name,
    email: data.email,
    company: data.company,
    website: data.website,
    country: data.country,
    platform: data.platform,
    requirement: data.requirement,
    source: "audit",
    landingPath: data.landingPath || "/free-ecommerce-audit",
    ...trackingData(data),
  };
}
