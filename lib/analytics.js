export function gaMeasurementId() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
  return /^G-[A-Z0-9]+$/i.test(id) ? id : "";
}

// Only these parameters may reach the analytics platform. Anything else is dropped, so a form
// value or contact detail cannot be sent by mistake.
const SAFE_PARAMS = new Set([
  "page_path",
  "page_title",
  "service_name",
  "cta_location",
  "cta_type",
  "form_type",
  "form_name",
  "landing_page_category",
  "error_fields",
  "cta",
  "project_category",
  "tool_category",
  "problem_category",
  "requested_help",
  "form_step",
  "enquiry_method",
  "landing_page",
]);

export function safeParams(params = {}) {
  return Object.fromEntries(
    Object.entries(params).filter(([key, value]) => SAFE_PARAMS.has(key) && value !== undefined && value !== ""),
  );
}

export function pageCategory(path) {
  if (path === "/") return "home";
  if (path.startsWith("/services")) return "service";
  if (path.startsWith("/ai-project-rescue")) return "project_rescue";
  if (/^\/(white-label|offshore|outsource)/.test(path)) return "partnership";
  if (path.endsWith("-packages")) return "packages";
  if (path.startsWith("/case-studies") || path === "/work") return "portfolio";
  if (path.startsWith("/contact") || path.startsWith("/free-ecommerce-audit")) return "enquiry";
  return "other";
}

export function track(name, params = {}) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  const path = window.location.pathname;
  window.gtag("event", name, { page_path: path, landing_page_category: pageCategory(path), ...safeParams(params) });
}

// Call only after the server confirms the enquiry was received. `generate_lead` is the one event
// to mark as a key event in GA4.
export function trackLead(formType, serviceName, extra = {}) {
  const params = { form_type: formType, service_name: serviceName, landing_page: window.location.pathname, ...extra };
  track("generate_lead", params);
  track("contact_form_success", params);
  if (formType === "white_label") track("agency_partnership_enquiry", params);
  if (formType === "audit") track("free_audit_request", params);
}
