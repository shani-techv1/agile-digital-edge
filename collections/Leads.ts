import type { CollectionConfig, Condition } from "payload";

const isRescue: Condition = (data) => data?.source === "project-rescue";

export const Leads: CollectionConfig = {
  slug: "leads",
  admin: {
    useAsTitle: "email",
    defaultColumns: ["createdAt", "name", "email", "source", "projectType", "status", "reference"],
    listSearchableFields: ["email", "name", "company", "reference"],
  },
  access: {
    create: () => false,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    // Screenshots can show private details, so they are removed together with the enquiry.
    afterDelete: [
      async ({ doc, req }) => {
        const ids = (doc.screenshots || []).map((file: string | { id: string }) => (typeof file === "string" ? file : file.id));
        if (!ids.length) return;
        await req.payload.delete({ collection: "rescueScreenshots", where: { id: { in: ids } }, overrideAccess: true, req });
      },
    ],
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "email", type: "email", required: true },
    { name: "company", type: "text", required: true },
    { name: "website", type: "text" },
    { name: "country", type: "text" },
    { name: "platform", type: "text" },
    { name: "requirement", type: "textarea" },
    {
      name: "source",
      type: "select",
      defaultValue: "audit",
      options: [
        { label: "Audit", value: "audit" },
        { label: "Contact", value: "contact" },
        { label: "White label", value: "white-label" },
        { label: "CTA", value: "cta" },
        { label: "Careers", value: "careers" },
        { label: "Referral", value: "referral" },
        { label: "AI Project Rescue", value: "project-rescue" },
      ],
    },
    { name: "phone", type: "text" },
    {
      type: "collapsible",
      label: "AI Project Rescue",
      admin: { condition: isRescue },
      fields: [
        { name: "reference", type: "text", index: true, admin: { readOnly: true } },
        { name: "projectType", type: "text", label: "Project category" },
        { name: "tools", type: "text", hasMany: true, label: "Tools used" },
        { name: "problems", type: "text", hasMany: true, label: "Reported problems" },
        { name: "helpWanted", type: "text", label: "Requested help" },
        { name: "timeline", type: "text", label: "Preferred timeframe" },
        {
          name: "schedulingStatus",
          type: "select",
          defaultValue: "not-requested",
          admin: {
            description: "Set to Meeting scheduled when the booking appears in the calendar. Match it by reference or email.",
          },
          options: [
            { label: "Not requested", value: "not-requested" },
            { label: "Call requested", value: "requested" },
            { label: "Meeting scheduled", value: "scheduled" },
          ],
        },
        { name: "preferredTime", type: "text", label: "Preferred call time" },
        { name: "timezone", type: "text", label: "Visitor's time zone" },
        { name: "screenshots", type: "relationship", relationTo: "rescueScreenshots", hasMany: true },
      ],
    },
    {
      name: "landingPath",
      type: "text",
      label: "Landing page",
    },
    { name: "utmSource", type: "text", label: "UTM source" },
    { name: "utmMedium", type: "text", label: "UTM medium" },
    { name: "utmCampaign", type: "text", label: "UTM campaign" },
    { name: "utmTerm", type: "text", label: "UTM term" },
    { name: "utmContent", type: "text", label: "UTM content" },
    { name: "gclid", type: "text" },
    { name: "referrer", type: "text" },
    { name: "ip", type: "text", admin: { readOnly: true } },
    {
      name: "owner",
      type: "relationship",
      relationTo: "users",
      label: "Sales owner",
    },
    {
      name: "status",
      type: "select",
      label: "Lead status",
      defaultValue: "new",
      options: [
        { label: "New", value: "new" },
        { label: "Contacted", value: "contacted" },
        { label: "Qualified", value: "qualified" },
        { label: "Consultation requested", value: "consultation-requested" },
        { label: "Meeting scheduled", value: "meeting-scheduled" },
        { label: "Under review", value: "under-review" },
        { label: "Estimate shared", value: "estimate-shared" },
        { label: "In progress", value: "in-progress" },
        { label: "Completed", value: "completed" },
        { label: "Closed", value: "closed" },
      ],
    },
    {
      name: "crmStatus",
      type: "select",
      label: "Email status",
      defaultValue: "skipped",
      admin: { description: "Whether the notification email was sent. Lead status is separate." },
      options: ["skipped", "sent", "error"],
    },
    { name: "crmProvider", type: "text" },
  ],
};
