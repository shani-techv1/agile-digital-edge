import assert from "node:assert/strict";
import { test } from "node:test";
import sharp from "sharp";
import { sentTooFast } from "../lib/leads/guard.js";
import { fieldErrors } from "../lib/leads/validate.js";
import { assess } from "../lib/rescue/assessment.js";
import { parseBookingUrl } from "../lib/rescue/booking.js";
import { customerEmail, internalEmail } from "../lib/rescue/emails.js";
import { createReference } from "../lib/rescue/reference.js";
import { callRequestSchema, rescueSchema } from "../lib/rescue/schema.js";
import { prepareScreenshots } from "../lib/rescue/screenshots.js";

const enquiry = {
  mode: "problem", projectType: "web-app", tools: ["lovable"], problems: ["login"], help: "fix",
  description: "Login works in the preview but not on my domain.", name: "Test Person", email: "person@example.com", country: "Canada",
};
const lead = { name: "Test Person", email: "person@example.com", projectType: "Web Application", reference: "APR-23456789", requirement: "It <b>fails</b>", schedulingStatus: "not-requested" };

test("a complete enquiry passes and optional fields can be left out", () => {
  const { data } = rescueSchema.safeParse(enquiry);
  assert.equal(data.phone, "");
  assert.equal(data.wantsCall, false);
});

test("required answers and unknown choices are reported by field", () => {
  const found = fieldErrors(rescueSchema.safeParse({ mode: "problem", tools: [], problems: [], projectType: "x" }).error);
  assert.deepEqual(Object.keys(found).sort(), ["country", "description", "email", "help", "name", "projectType"]);
});

test("passwords and keys are stopped, ordinary wording is not", () => {
  const ok = (description) => rescueSchema.safeParse({ ...enquiry, description }).success;
  assert.equal(ok("The password is hunter22 for the admin area"), false);
  assert.equal(ok(`My key is ${"sk_" + "live_" + "a".repeat(24)} and it fails`), false);
  assert.equal(ok("Password reset emails are not arriving. The API key is missing."), true);
  assert.equal(ok("My password: reset link does not work"), true);
});

test("a call request needs only a name, email and topic", () => {
  assert.equal(callRequestSchema.safeParse({ mode: "call", name: "Test Person", email: "person@example.com", description: "My app" }).success, true);
});

test("fast submissions are refused whatever the visitor's clock says", () => {
  assert.equal(sentTooFast({ elapsedMs: 300 }), true);
  assert.equal(sentTooFast({}), true);
  assert.equal(sentTooFast({ elapsedMs: 9000 }), false);
  assert.equal(sentTooFast({ formStartedAt: Date.now() - 9000 }), false);
});

test("the suggestion follows the answers", () => {
  assert.equal(assess(enquiry).specialist, "Full-stack developer");
  assert.equal(assess({ projectType: "seo", problems: ["not-indexed"], help: "traffic" }).service, "SEO for AI-Built Websites");
  assert.equal(assess({ projectType: "other", problems: ["unsure"], help: "recommend" }).service, "Project Review");
  assert.equal(assess(enquiry).project, "Web Application made with Lovable");
});

test("references are readable and do not repeat", () => {
  const all = Array.from({ length: 2000 }, createReference);
  assert.equal(new Set(all).size, 2000);
  assert.ok(all.every((value) => /^APR-[2-9A-HJKMNP-TV-Z]{8}$/.test(value)));
});

test("booking links: Google pages embed, short links open, unsafe links are ignored", () => {
  assert.match(parseBookingUrl("https://calendar.google.com/calendar/appointments/schedules/abc").embedUrl, /gv=true/);
  assert.equal(parseBookingUrl("https://calendar.app.google/abc").embedUrl, "");
  for (const value of ["", undefined, "javascript:alert(1)", "http://example.com"]) assert.equal(parseBookingUrl(value), null);
});

test("the team email escapes visitor text and keeps the subject on one line", () => {
  const mail = internalEmail(lead);
  assert.equal(mail.subject, "New AI Project Rescue Enquiry — Web Application");
  assert.ok(mail.html.includes("It &lt;b&gt;fails&lt;/b&gt;"));
});

test("the customer email cannot carry someone else's message", () => {
  const mail = customerEmail({ ...lead, name: "http://spam.example win a prize" });
  assert.equal(mail.subject, "We've received your project details");
  assert.ok(mail.text.startsWith("Hi there,"));
  assert.ok(mail.text.includes("APR-23456789"));
  assert.ok(!mail.html.includes("spam") && !mail.html.includes("fails"));
  assert.ok(!mail.text.includes("Schedule a Consultation"), "no link without a calendar");
  assert.ok(customerEmail({ ...lead, name: "Zoë Test" }).text.startsWith("Hi Zoë,"));
});

test("screenshots are checked by content and cleaned", async () => {
  const image = await sharp({ create: { width: 20, height: 20, channels: 3, background: "red" } }).withExif({ IFD0: { Copyright: "private" } }).jpeg().toBuffer();
  const file = (bytes, type = "image/png") => new File([bytes], "../../evil.php.png", { type });

  delete process.env.PRIVATE_UPLOAD_DIR;
  assert.ok((await prepareScreenshots([file(image)])).error);
  assert.deepEqual(await prepareScreenshots([]), { images: [] });

  process.env.PRIVATE_UPLOAD_DIR = "unused";
  const { images } = await prepareScreenshots([file(Buffer.concat([image, Buffer.from("<?php evil")]))]);
  assert.equal(images[0].format, "jpeg");
  assert.equal((await sharp(images[0].data).metadata()).exif, undefined);
  assert.ok(!images[0].data.includes("<?php"));
  assert.ok((await prepareScreenshots([file("<svg xmlns='http://www.w3.org/2000/svg'/>")])).error);
  assert.ok((await prepareScreenshots([file("not an image")])).error);
  assert.ok((await prepareScreenshots([file(Buffer.alloc(5 * 1024 * 1024 + 1))])).error);
  assert.ok((await prepareScreenshots(Array(4).fill(file(image)))).error);
  delete process.env.PRIVATE_UPLOAD_DIR;
});
