import assert from "node:assert/strict";
import { test } from "node:test";
import { CONTACT_SERVICES, SERVICE_BY_SLUG } from "../data/form-options.js";
import { auditLeadSchema, careerSchema, contactLeadSchema, fieldErrors, referralSchema, whiteLabelLeadSchema } from "../lib/leads/validate.js";

const contact = { name: "Test Person", email: "person@example.com", message: "Please quote for a new site." };

test("the contact form needs only a name, email and message", () => {
  const { data } = contactLeadSchema.safeParse(contact);
  assert.equal(data.website, "");
  assert.equal(data.consent, false);
});

test("a website without a protocol is accepted", () => {
  assert.equal(contactLeadSchema.parse({ ...contact, website: "example.com" }).website, "https://example.com");
});

test("unsafe or invalid contact values are rejected with a field name", () => {
  const bad = { ...contact, email: "nope", website: "javascript:alert(1)", service: "Unknown", timeline: "Soon", phone: "abc" };
  const errors = fieldErrors(contactLeadSchema.safeParse(bad).error);
  assert.deepEqual(Object.keys(errors).sort(), ["email", "phone", "service", "timeline", "website"]);
});

test("every pre-filled service is an option in the form", () => {
  for (const [slug, service] of Object.entries(SERVICE_BY_SLUG)) assert.ok(CONTACT_SERVICES.includes(service), slug);
});

test("the white-label form needs a company", () => {
  assert.equal(whiteLabelLeadSchema.safeParse(contact).success, false);
  assert.equal(whiteLabelLeadSchema.safeParse({ ...contact, company: "Example Agency" }).success, true);
});

test("the audit form asks for a business email", () => {
  const audit = {
    name: "Test Person", email: "person@gmail.com", company: "Example", website: "https://example.com", country: "Canada",
    platform: "Shopify", requirement: "Checkout is slow on mobile devices.", formStartedAt: 1,
  };
  assert.deepEqual(Object.keys(fieldErrors(auditLeadSchema.safeParse(audit).error)), ["email"]);
  assert.equal(auditLeadSchema.safeParse({ ...audit, email: "person@example.com" }).success, true);
});

test("a career profile needs an area, a link to work and permission", () => {
  const profile = { ...contact, area: "Web development", website: "example.com/cv", agree: true };
  assert.equal(careerSchema.parse(profile).website, "https://example.com/cv");
  assert.deepEqual(Object.keys(fieldErrors(careerSchema.safeParse(contact).error)).sort(), ["agree", "area", "website"]);
});

test("a referral needs a business and permission to contact it", () => {
  assert.equal(referralSchema.safeParse({ ...contact, company: "Example Shop", contactEmail: "", agree: true }).success, true);
  assert.deepEqual(Object.keys(fieldErrors(referralSchema.safeParse({ ...contact, contactEmail: "nope" }).error)).sort(), ["agree", "company", "contactEmail"]);
});
