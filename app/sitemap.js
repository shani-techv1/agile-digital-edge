import { getHubAvailability } from "../lib/hubs";
import { getBaseUrl, robotsFromDoc } from "../lib/seo";
import { caseStudies } from "../data/case-studies";
import { marketPages } from "../data/market-pages";
import { hub } from "../data/rescue/hub";
import { rescuePages } from "../data/rescue/pages";
import { servicePages } from "../data/service-pages";
import { products } from "../data/products";

export const revalidate = 3600;

const CONTENT_UPDATED = [
  "/",
  "/services",
  "/white-label-software-developer",
  "/web-packages",
  "/seo-packages",
  "/ppc-packages",
  "/smo-packages",
  "/free-ecommerce-audit",
  "/about",
  "/contact",
].map((path) => [path, "2026-12-30"]);

export default async function sitemap() {
  const hubs = await getHubAvailability();
  // Dates are the last time the page content changed. Leave one out rather than guess it.
  const updated = Object.fromEntries([
    ...CONTENT_UPDATED,
    ...servicePages.map((page) => [`/services/${page.slug}`, page.updated]),
    ...marketPages.map((page) => [`/${page.slug}`, page.updated]),
    [hub.path, hub.updated],
    ...rescuePages.map((page) => [`${hub.path}/${page.slug}`, page.updated]),
  ]);
  const staticPaths = [
    "/",
    "/services",
    ...servicePages.map((page) => `/services/${page.slug}`),
    "/services/seo",
    hub.path,
    ...rescuePages.map((page) => `${hub.path}/${page.slug}`),
    "/white-label-software-developer",
    ...marketPages.map((page) => `/${page.slug}`),
    "/web-packages",
    "/seo-packages",
    "/ppc-packages",
    "/smo-packages",
    "/free-ecommerce-audit",
    "/about",
    "/why-agile",
    "/work",
    "/careers",
    "/refer-and-earn",
    "/contact",
    ...(hubs.solutions ? ["/solutions"] : []),
    ...(hubs.industries ? ["/industries"] : []),
    "/case-studies",
    ...caseStudies.map((story) => `/case-studies/${story.slug}`),
    "/products",
    ...products.map((product) => `/products/${product.slug}`),
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const pages = staticPaths.map((path) => entry(path === "/" ? "" : path, updated[path]));

  try {
    const { findPublished } = await import("../lib/content");
    const [landings, industries, stories] = await Promise.all([
      findPublished("landingPages", { "meta.noindex": { not_equals: true } }, 500),
      findPublished("industries", { "meta.noindex": { not_equals: true } }, 200),
      findPublished("caseStudies", { "meta.noindex": { not_equals: true } }, 200),
    ]);

    for (const doc of landings.docs.filter(isIndexable)) {
      pages.push(entry(`/${doc.slug}`, doc.updatedAt));
    }
    for (const doc of industries.docs.filter(isIndexable)) {
      pages.push(entry(`/industries/${doc.slug}`, doc.updatedAt));
    }
    for (const doc of stories.docs.filter((doc) => isIndexable(doc) && !staticPaths.includes(`/case-studies/${doc.slug}`))) {
      pages.push(entry(`/case-studies/${doc.slug}`, doc.updatedAt));
    }
  } catch (error) {
    console.error("Sitemap CMS lookup failed", error);
  }

  return pages;
}

function isIndexable(doc) {
  return robotsFromDoc(doc).index;
}

function entry(path, updatedAt) {
  const page = { url: `${getBaseUrl()}${path}` };
  if (updatedAt) page.lastModified = new Date(updatedAt);
  return page;
}
