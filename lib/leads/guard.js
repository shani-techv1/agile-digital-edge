const HOUR = 60 * 60 * 1000;
const DUPLICATE_WINDOW = 10 * 60 * 1000;
const MAX_PER_HOUR = 5;

// People need a few seconds to fill in a form. A faster submission is a script.
export function sentTooFast(body) {
  const elapsed = Number(body.elapsedMs ?? Date.now() - Number(body.formStartedAt));
  return !(elapsed >= 2000);
}

export const TOO_FAST = {
  message: "Wait a moment and submit the form again.",
  errors: { formStartedAt: "Refresh the page and try again." },
};

export function clientIp(req) {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export async function isRateLimited(payload, ip) {
  // Without an address every visitor would share one limit.
  if (ip === "unknown") return false;
  const recent = await payload.count({
    collection: "leads",
    overrideAccess: true,
    where: {
      and: [{ ip: { equals: ip } }, { createdAt: { greater_than: new Date(Date.now() - HOUR).toISOString() } }],
    },
  });
  return recent.totalDocs >= MAX_PER_HOUR;
}

// The same enquiry sent again within ten minutes is a retry, not a new lead. Returns the first one.
export async function findDuplicate(payload, { email, source, requirement }) {
  const recent = await payload.find({
    collection: "leads",
    overrideAccess: true,
    depth: 0,
    limit: 1,
    where: {
      and: [
        { email: { equals: email } },
        { source: { equals: source } },
        { requirement: { equals: requirement } },
        { createdAt: { greater_than: new Date(Date.now() - DUPLICATE_WINDOW).toISOString() } },
      ],
    },
  });
  return recent.docs[0] || null;
}
