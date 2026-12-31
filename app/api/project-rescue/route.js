import { HELP_TYPES, MAX_SCREENSHOTS, MAX_SCREENSHOT_BYTES, PROBLEMS, PROJECT_TYPES, TOOLS, labelOf } from "../../../data/rescue/options";
import { handleEnquiry, reject, trackingData } from "../../../lib/leads/enquiry";
import { TOO_FAST, sentTooFast } from "../../../lib/leads/guard";
import { getMailer } from "../../../lib/mail";
import { customerEmail, internalEmail } from "../../../lib/rescue/emails";
import { createReference } from "../../../lib/rescue/reference";
import { callRequestSchema, rescueSchema } from "../../../lib/rescue/schema";
import { prepareScreenshots, saveScreenshots } from "../../../lib/rescue/screenshots";

const MAX_REQUEST_BYTES = MAX_SCREENSHOTS * MAX_SCREENSHOT_BYTES + 200_000;

// Receives form data: `enquiry` holds the answers as JSON and `screenshots` holds the files.
export async function POST(req) {
  if (Number(req.headers.get("content-length")) > MAX_REQUEST_BYTES) {
    return reject("The screenshots are too large. Each one must be 5 MB or smaller.", { status: 413 });
  }

  let body;
  let files;
  try {
    const form = await req.formData();
    body = JSON.parse(form.get("enquiry"));
    files = form.getAll("screenshots").filter((file) => typeof file !== "string" && file.size > 0);
  } catch {
    return reject("We could not read the form. Refresh the page and try again.");
  }
  if (!body || typeof body !== "object") return reject("We could not read the form. Refresh the page and try again.");
  if (!body.website_hp && sentTooFast(body)) return reject(TOO_FAST.message, TOO_FAST);

  const schema = body.mode === "call" ? callRequestSchema : rescueSchema;
  // Read the images only for an enquiry that is otherwise valid.
  const { images = [], error } =
    !body.website_hp && schema.safeParse(body).success ? await prepareScreenshots(files) : {};
  if (error) return reject(error, { errors: { screenshots: error } });

  return handleEnquiry(req, {
    body,
    schema,
    toLead,
    sendEmail,
    afterSave: async (payload, lead) => {
      if (!images.length) return {};
      return { screenshots: await saveScreenshots(payload, lead.reference, images) };
    },
    reply: (lead, extra) => ({
      reference: lead.reference,
      screenshotsMissing: images.length > 0 && !extra.screenshots && !lead.screenshots?.length,
    }),
  });
}

function toLead(data) {
  const call = data.mode === "call" || data.wantsCall;
  return {
    source: "project-rescue",
    reference: createReference(),
    name: data.name,
    email: data.email,
    phone: data.phone,
    company: data.company,
    country: data.country,
    website: data.website,
    projectType: labelOf(PROJECT_TYPES, data.projectType),
    tools: data.tools?.map((id) => labelOf(TOOLS, id)),
    problems: data.problems?.map((id) => PROBLEMS[id].label),
    requirement: data.description,
    helpWanted: labelOf(HELP_TYPES, data.help),
    timeline: data.timeline,
    preferredTime: data.preferredTime,
    timezone: data.timezone,
    schedulingStatus: call ? "requested" : "not-requested",
    status: call ? "consultation-requested" : "new",
    landingPath: data.landingPath || "/ai-project-rescue",
    ...trackingData(data),
  };
}

async function sendEmail(data, lead) {
  const { transporter, user } = getMailer();
  await transporter.sendMail({
    from: `"AI Project Rescue" <${user}>`,
    replyTo: lead.email,
    to: user,
    cc: "shani@agiledigitaledge.com",
    ...internalEmail(lead),
  });

  // The enquiry has reached us, so a failed acknowledgement must not look like a failed enquiry.
  try {
    await transporter.sendMail({ from: `"Agile Digital Edge" <${user}>`, to: lead.email, ...customerEmail(lead) });
  } catch (error) {
    console.error("Unable to send the rescue acknowledgement", error);
  }
}
