import { z } from "zod";
import { BUDGETS, CONTACT_SERVICES, COUNTRIES, TEAM_SIZES, TIMELINES, WHITE_LABEL_SERVICES } from "../../data/form-options";
import { CAREER_AREAS, CAREER_LEVELS } from "../../data/careers";

const FREE_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.uk",
  "yahoo.co.in",
  "ymail.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "msn.com",
  "icloud.com",
  "me.com",
  "mac.com",
]);

export const PLATFORMS = [
  "Shopify",
  "Shopify Plus",
  "BigCommerce",
  "WooCommerce",
  "Magento",
  "Adobe Commerce",
  "Custom",
  "Other",
];

export const auditLeadSchema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z
    .string()
    .trim()
    .email("Enter a valid business email.")
    .refine((value) => !FREE_DOMAINS.has(value.split("@")[1]?.toLowerCase()), {
      message: "Use a business email address.",
    }),
  company: z.string().trim().min(2, "Enter your company name."),
  website: z
    .string()
    .trim()
    .url("Enter a valid website URL.")
    .refine((value) => /^https?:\/\//i.test(value), "Website URL must start with http or https."),
  country: z.string().refine((value) => COUNTRIES.includes(value), "Select a country."),
  platform: z.string().refine((value) => PLATFORMS.includes(value), "Select an ecommerce platform."),
  requirement: z.string().trim().min(20, "Describe the requirement in at least 20 characters."),
  website_hp: z.string().optional().default(""),
  formStartedAt: z.coerce.number({ message: "Refresh the page and try again." }),
  utmSource: z.string().optional().default(""),
  utmMedium: z.string().optional().default(""),
  utmCampaign: z.string().optional().default(""),
  utmTerm: z.string().optional().default(""),
  utmContent: z.string().optional().default(""),
  gclid: z.string().optional().default(""),
  referrer: z.string().optional().default(""),
  landingPath: z.string().optional().default(""),
});

export const trackingFields = {
  utmSource: z.string().optional().default(""),
  utmMedium: z.string().optional().default(""),
  utmCampaign: z.string().optional().default(""),
  utmTerm: z.string().optional().default(""),
  utmContent: z.string().optional().default(""),
  gclid: z.string().optional().default(""),
  referrer: z.string().optional().default(""),
  landingPath: z.string().optional().default(""),
};

export const personFields = {
  name: z.string().trim().min(2, "Enter your name.").max(120, "Use 120 characters or fewer."),
  email: z.string().trim().max(200, "Use 200 characters or fewer.").email("Enter a valid email address."),
};

export const messageField = z
  .string()
  .trim()
  .min(2, "Enter a short message.")
  .max(5000, "Use 5,000 characters or fewer.");

export function optionalChoice(options, message) {
  return z
    .string()
    .optional()
    .default("")
    .refine((value) => value === "" || options.includes(value), message);
}

function isWebAddress(value) {
  try {
    const url = new URL(value);
    return /^https?:$/.test(url.protocol) && url.hostname.includes(".");
  } catch {
    return false;
  }
}

export const optionalPhone = z
  .string()
  .trim()
  .optional()
  .default("")
  .refine((value) => value === "" || /^[+()\d\s.-]{7,25}$/.test(value), "Enter a valid phone number.");

export const optionalWebsite = z
  .string()
  .trim()
  .max(300, "Use 300 characters or fewer.")
  .optional()
  .default("")
  .transform((value) => (value && !/^[a-z][a-z\d+.-]*:/i.test(value) ? `https://${value}` : value))
  .refine((value) => value === "" || isWebAddress(value), "Enter a valid website address.");

export const contactLeadSchema = z.object({
  ...personFields,
  company: z.string().trim().max(160, "Use 160 characters or fewer.").optional().default(""),
  phone: optionalPhone,
  website: optionalWebsite,
  country: optionalChoice(COUNTRIES, "Select a country from the list."),
  timeline: optionalChoice(TIMELINES, "Select a timeline from the list."),
  service: optionalChoice(CONTACT_SERVICES, "Select a service from the list."),
  budget: optionalChoice(BUDGETS, "Select a budget from the list."),
  message: messageField,
  consent: z.boolean().optional().default(false),
  ...trackingFields,
});

export const whiteLabelLeadSchema = z.object({
  ...personFields,
  company: z.string().trim().min(2, "Enter your company name.").max(160, "Use 160 characters or fewer."),
  country: optionalChoice(COUNTRIES, "Select a country from the list."),
  teamSize: optionalChoice(TEAM_SIZES, "Select a team size from the list."),
  services: z.array(z.enum(WHITE_LABEL_SERVICES, "Select services from the list.")).optional().default([]),
  message: messageField,
  ...trackingFields,
});

const agreed = (message) => z.boolean().optional().default(false).refine(Boolean, message);
const shortText = z.string().trim().max(160, "Use 160 characters or fewer.").optional().default("");

export const careerSchema = z.object({
  ...personFields,
  phone: optionalPhone,
  area: z.string().refine((value) => CAREER_AREAS.includes(value), "Select an area."),
  level: optionalChoice(CAREER_LEVELS, "Select an option from the list."),
  place: shortText,
  website: optionalWebsite.refine(Boolean, "Add a link to your CV, portfolio or profile."),
  message: messageField,
  agree: agreed("Tick the box so we may keep your details."),
  ...trackingFields,
});

export const referralSchema = z.object({
  ...personFields,
  phone: optionalPhone,
  company: z.string().trim().min(2, "Enter the name of the business.").max(160, "Use 160 characters or fewer."),
  website: optionalWebsite,
  contactName: shortText,
  contactEmail: z.union([z.literal(""), personFields.email]).optional().default(""),
  message: messageField,
  agree: agreed("Please check that they are happy to hear from us."),
  ...trackingFields,
});

export function fieldErrors(error) {
  const errors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}
