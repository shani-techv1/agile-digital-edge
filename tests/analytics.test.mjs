import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { pageCategory, safeParams, track, trackLead } from "../lib/analytics.js";

let events = [];

function openPage(pathname) {
  events = [];
  globalThis.window = { location: { pathname }, gtag: (_, name, params) => events.push({ name, params }) };
}

afterEach(() => {
  delete globalThis.window;
});

test("personal details never reach analytics", () => {
  const params = { form_type: "contact", email: "person@example.com", name: "Person", phone: "123", message: "Hi", href: "mailto:a@b.c" };
  assert.deepEqual(safeParams(params), { form_type: "contact" });
});

test("events carry the page path without its query string", () => {
  openPage("/services/cms-migration");
  track("service_cta_click", { cta_location: "hero", email: "person@example.com" });
  assert.deepEqual(events, [
    { name: "service_cta_click", params: { page_path: "/services/cms-migration", landing_page_category: "service", cta_location: "hero" } },
  ]);
});

test("a lead sends generate_lead once, plus the event for its form", () => {
  openPage("/white-label-software-developer");
  trackLead("white_label");
  assert.deepEqual(events.map((event) => event.name), ["generate_lead", "contact_form_success", "agency_partnership_enquiry"]);
  openPage("/free-ecommerce-audit");
  trackLead("audit");
  assert.deepEqual(events.map((event) => event.name), ["generate_lead", "contact_form_success", "free_audit_request"]);
});

test("tracking does nothing when analytics is blocked", () => {
  globalThis.window = { location: { pathname: "/" } };
  assert.doesNotThrow(() => track("generate_lead"));
});

test("pages are grouped by purpose", () => {
  assert.equal(pageCategory("/"), "home");
  assert.equal(pageCategory("/white-label-development-usa"), "partnership");
  assert.equal(pageCategory("/smo-packages"), "packages");
  assert.equal(pageCategory("/contact"), "enquiry");
});
