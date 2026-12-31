import { company } from "../data/company";
import { absoluteUrl } from "./seo";

export const organizationFallback = {
  organizationName: company.name,
  siteUrl: absoluteUrl("/"),
  email: company.email,
  telephone: company.phoneHref.replace("tel:", ""),
  ...company.address,
  sameAs: company.socialProfiles.map((profile) => profile.url),
};

// Stable identifiers let every page refer to the same organization and website
// instead of describing them again.
export const organizationId = `${absoluteUrl("/")}/#organization`;
export const websiteId = `${absoluteUrl("/")}/#website`;

const ADDRESS_FIELDS = ["streetAddress", "addressLocality", "addressRegion", "postalCode", "addressCountry"];

export function organizationSchema(settings = {}) {
  const data = { ...organizationFallback, ...stripEmpty(withoutMailingAddress(settings)) };
  const cmsProfiles = (settings.sameAs || []).map((item) => item?.url).filter(Boolean);
  const sameAs = [...new Set([...organizationFallback.sameAs, ...cmsProfiles])];

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: data.organizationName,
    legalName: company.legalName,
    description: company.description,
    url: data.siteUrl || absoluteUrl("/"),
    email: data.email,
    telephone: data.telephone,
    logo: { "@type": "ImageObject", url: absoluteUrl("/logo/agile.png"), width: 542, height: 544 },
    sameAs,
    address: {
      "@type": "PostalAddress",
      ...stripEmpty(Object.fromEntries(ADDRESS_FIELDS.map((field) => [field, data[field]]))),
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: data.email,
      telephone: data.telephone,
      availableLanguage: "English",
    },
    areaServed: company.serviceAreas.map((name) => ({ "@type": "Country", name })),
    knowsAbout: company.expertise,
  };
}

// The first CMS seed stored the US mailing address as the company address. It is a postal
// address only, so it is ignored here until an editor enters the real one.
function withoutMailingAddress(settings) {
  if (settings.streetAddress !== company.usMailingAddress.streetAddress) return settings;
  return Object.fromEntries(Object.entries(settings).filter(([key]) => !ADDRESS_FIELDS.includes(key)));
}

export function websiteSchema(settings = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: settings.organizationName || organizationFallback.organizationName,
    url: settings.siteUrl || absoluteUrl("/"),
    inLanguage: "en",
    publisher: { "@id": organizationId },
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageSchema({ type = "WebPage", name, description, path, image, dateModified, about }) {
  const url = absoluteUrl(path);
  const schema = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    name,
    description,
    url,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    about: about || { "@id": organizationId },
  };
  if (dateModified) schema.dateModified = dateModified;
  if (image) schema.primaryImageOfPage = { "@type": "ImageObject", url: absoluteUrl(image) };
  return schema;
}

export function serviceId(path) {
  return `${absoluteUrl(path)}#service`;
}

export function serviceSchema({ name, description, path, areaServed, serviceType }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(path),
    name,
    serviceType: serviceType || name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": organizationId },
  };
  const areas = areaServed ? [areaServed].flat() : company.serviceAreas;
  schema.areaServed = areas.map((area) => ({ "@type": "Country", name: area }));
  return schema;
}

// Google no longer shows FAQ rich results. The markup still describes visible questions and
// answers for other consumers, so use it only for FAQs that appear on the page.
export function faqSchema(faqs = []) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

function stripEmpty(settings) {
  return Object.fromEntries(
    Object.entries(settings).filter(([, value]) => value !== undefined && value !== null && value !== ""),
  );
}
