import { NextResponse } from "next/server";
import { getPayloadClient } from "../payload";
import { clientIp, findDuplicate, isRateLimited } from "./guard";
import { saveLead } from "./saveLead";
import { fieldErrors } from "./validate";

export function reject(message, { status = 400, errors } = {}) {
  return NextResponse.json({ message, ...(errors ? { errors } : {}) }, { status });
}

// Shared by every enquiry form: validate, store, then notify by email.
// The visitor sees success once the enquiry is stored or emailed, so a mail outage
// does not lose the lead or prompt the visitor to send it twice.
//
// Optional hooks:
//   body       a body that the route has already read
//   afterSave  runs once the lead is stored and returns extra fields for it, such as uploads
//   reply      adds fields to the success response
export async function handleEnquiry(req, { schema, toLead, sendEmail, body: given, afterSave, reply = () => ({}) }) {
  const body = given ?? (await req.json().catch(() => null));
  if (!body || typeof body !== "object") return reject("Send a JSON body.");
  if (body.website_hp) return reject("Unable to submit the form.");

  const parsed = schema.safeParse(body);
  if (!parsed.success) return reject("Check the highlighted fields.", { errors: fieldErrors(parsed.error) });

  const data = parsed.data;
  const lead = { ...toLead(data), ip: clientIp(req) };
  const received = (extra) => NextResponse.json({ message: "Enquiry received.", ...extra });
  let payload;
  let saved;
  let extra = {};

  try {
    payload = await getPayloadClient();
    const earlier = await findDuplicate(payload, lead);
    if (earlier) return received({ ...reply(earlier, {}), duplicate: true });
    if (await isRateLimited(payload, lead.ip)) return reject("Too many requests. Try again later.", { status: 429 });
    saved = await saveLead(lead);
  } catch (error) {
    console.error(`Unable to store ${lead.source} enquiry`, error);
  }

  if (saved && afterSave) {
    try {
      extra = (await afterSave(payload, saved)) || {};
    } catch (error) {
      console.error(`Unable to finish storing ${lead.source} enquiry`, error);
    }
  }

  let emailed = false;
  let delivery;
  try {
    // May return CRM fields to store with the lead.
    delivery = await sendEmail(data, { ...lead, ...extra, id: saved?.id });
    emailed = true;
  } catch (error) {
    console.error(`Unable to email ${lead.source} enquiry`, error);
  }

  if (saved) {
    await payload
      .update({
        collection: "leads",
        id: saved.id,
        overrideAccess: true,
        data: { crmStatus: emailed ? "sent" : "error", ...delivery, ...extra },
      })
      .catch((error) => console.error("Unable to update lead email status", error));
  }

  if (!saved && !emailed) {
    return reject("We could not send your enquiry. Please try again or email us directly.", { status: 500 });
  }
  return received(reply(lead, extra));
}

export function trackingData(data) {
  return {
    utmSource: data.utmSource,
    utmMedium: data.utmMedium,
    utmCampaign: data.utmCampaign,
    utmTerm: data.utmTerm,
    utmContent: data.utmContent,
    gclid: data.gclid,
    referrer: data.referrer,
  };
}
