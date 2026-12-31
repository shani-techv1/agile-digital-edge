import { codePages } from "./pages-code";
import { platformPages } from "./pages-platforms";
import { growthPages } from "./pages-growth";
import { explainLink } from "./options";

export const rescuePages = [...codePages, ...platformPages, ...growthPages].map((page) => ({
  ...page,
  group: "AI Project Rescue",
  updated: "2026-12-30",
  enquiryHref: explainLink(page.start),
}));

export const rescuePageBySlug = Object.fromEntries(rescuePages.map((page) => [page.slug, page]));
