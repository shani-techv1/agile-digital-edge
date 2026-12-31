import { z } from "zod";
import { COUNTRIES } from "../../data/form-options";
import { HELP_TYPES, PROJECT_TYPES, RESCUE_TIMELINES, TOOLS, PROBLEMS } from "../../data/rescue/options";
import { messageField, optionalChoice, optionalPhone, optionalWebsite, personFields, trackingFields } from "../leads/validate";
import { SECRET_MESSAGE, containsSecret } from "./secrets";

const ids = (list) => list.map((item) => item.id);

const description = messageField.refine((value) => !containsSecret(value), SECRET_MESSAGE);

const shared = {
  ...personFields,
  phone: optionalPhone,
  preferredTime: z.string().trim().max(200, "Use 200 characters or fewer.").optional().default(""),
  timezone: z.string().trim().max(60).regex(/^[\w/+-]*$/).optional().catch("").default(""),
  ...trackingFields,
};

// The full form.
export const rescueSchema = z.object({
  ...shared,
  mode: z.literal("problem"),
  projectType: z.enum(ids(PROJECT_TYPES), "Choose what you are working on."),
  tools: z.array(z.enum(ids(TOOLS))).max(TOOLS.length).optional().default([]),
  problems: z.array(z.enum(Object.keys(PROBLEMS))).max(12).optional().default([]),
  description: description.refine((value) => value.length >= 15, "Please add a little more detail, such as what you expected and what happened."),
  help: z.enum(ids(HELP_TYPES), "Choose how you would like us to help."),
  website: optionalWebsite,
  timeline: optionalChoice(RESCUE_TIMELINES, "Select a timeframe from the list."),
  country: z.string().refine((value) => COUNTRIES.includes(value), "Select your country."),
  company: z.string().trim().max(160, "Use 160 characters or fewer.").optional().default(""),
  wantsCall: z.boolean().optional().default(false),
});

// The short form for people who would rather talk first.
export const callRequestSchema = z.object({
  ...shared,
  mode: z.literal("call"),
  description,
  country: optionalChoice(COUNTRIES, "Select a country from the list."),
});
