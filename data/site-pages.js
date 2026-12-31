import { marketPages } from "./market-pages";
import { hub } from "./rescue/hub";
import { rescuePages } from "./rescue/pages";
import { servicePages } from "./service-pages";

const fixedPages = {
  "/white-label-software-developer": {
    title: "White Label Software Development",
    description: "Websites, stores, apps and custom software delivered under your agency's brand.",
  },
  "/services/seo": {
    title: "SEO Services",
    description: "Technical, on-page, ecommerce, local and content SEO.",
  },
  "/seo-packages": { title: "SEO Packages", description: "Monthly SEO plans with listed deliverables and prices." },
  "/ppc-packages": { title: "PPC Packages", description: "Paid search and social management with set monthly fees." },
  "/smo-packages": { title: "SMO Packages", description: "Monthly social media plans with listed deliverables and prices." },
  "/web-packages": { title: "Web Design Packages", description: "Website packages with design, hosting and maintenance hours." },
};

const pages = {
  [hub.path]: { title: hub.name, description: hub.card },
  ...fixedPages,
  ...Object.fromEntries(servicePages.map((page) => [`/services/${page.slug}`, { title: page.name, description: page.card }])),
  ...Object.fromEntries(rescuePages.map((page) => [`${hub.path}/${page.slug}`, { title: page.name, description: page.card }])),
  ...Object.fromEntries(marketPages.map((page) => [`/${page.slug}`, { title: page.name, description: page.card }])),
};

// Accepts service slugs ("cms-migration") or full paths ("/seo-packages").
export function pageLinks(refs = []) {
  return refs.map((ref) => {
    const href = ref.startsWith("/") ? ref : `/services/${ref}`;
    if (!pages[href]) throw new Error(`Unknown internal link: ${ref}`);
    return { href, ...pages[href] };
  });
}

const GROUP_ORDER = [
  "Agency partnerships",
  "Web development",
  "Ecommerce",
  "Mobile apps",
  "Migration and support",
  "AI and automation",
  "Digital marketing",
  "Social media",
  "Design and content",
];

const extraByGroup = {
  "AI and automation": [hub.path],
  "Agency partnerships": ["/white-label-software-developer"],
  "Digital marketing": ["/services/seo"],
};

// Used by the services page, header and footer so the lists cannot drift apart.
export const serviceGroups = GROUP_ORDER.map((title) => ({
  title,
  items: pageLinks([
    ...(extraByGroup[title] || []),
    ...servicePages.filter((page) => page.group === title).map((page) => page.slug),
  ]),
}));

export const rescueLinks = pageLinks(rescuePages.map((page) => `${hub.path}/${page.slug}`));

export const marketLinks = pageLinks(marketPages.map((page) => `/${page.slug}`));
