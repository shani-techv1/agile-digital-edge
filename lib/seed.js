import { organizationFallback } from "./schema";

const stories = [
  {
    title: "Automating Inventory for Scale",
    slug: "luxe-apparel",
    legacyId: "1",
    client: "Luxe Apparel",
    industry: "Fashion",
    platform: "Shopify",
    services: ["Shopify App", "Automation"],
    challenge:
      "Luxe Apparel was struggling with overselling issues due to inventory discrepancies between their 5 warehouses and online store. Manual updates were prone to errors and took valuable time.",
    existingPlatform: "Shopify",
    requirements:
      "Synchronize inventory across five warehouses and the online store without manual updates, and stop overselling.",
    solution:
      "We developed a bespoke private Shopify App using Node.js and React. The app hooks into Shopify's inventory webhooks and synchronizes stock levels across all locations automatically.",
    features: [
      { title: "Realtime inventory sync", description: "Stock levels update across locations automatically." },
      { title: "Warehouse coverage", description: "Five warehouses stay aligned with the Shopify storefront." },
    ],
    integrations: [{ name: "Shopify" }, { name: "Redis" }],
    results: [
      { label: "Hours Saved/Week", value: "20+" },
      { label: "Sync Speed", value: "< 2s" },
      { label: "Overselling Incidents", value: "0" },
    ],
    technology: ["Shopify App", "Node.js", "React", "Redis"],
  },
  {
    title: "Legacy to Next.js Migration",
    slug: "techstream",
    legacyId: "2",
    client: "TechStream",
    industry: "Technology",
    platform: "Next.js",
    services: ["Migration", "SEO"],
    challenge:
      "The client's existing PHP application was slow, difficult to maintain, and suffering in search rankings due to poor core web vitals.",
    existingPlatform: "PHP",
    requirements: "Replace the legacy PHP frontend with a faster architecture the marketing team can update.",
    solution:
      "We re-architected the frontend using Next.js for server-side rendering and static generation, and implemented a headless CMS so the marketing team can update content.",
    features: [
      { title: "Server rendering", description: "Pages render on the server for faster first loads and clearer HTML." },
      { title: "Headless content", description: "Marketing can publish updates without a developer release." },
    ],
    integrations: [{ name: "Headless CMS" }],
    results: [
      { label: "Performance", value: "3x Faster" },
      { label: "Traffic Increase", value: "+150%" },
      { label: "SEO Score", value: "100" },
    ],
    technology: ["Next.js", "Tailwind CSS", "SEO"],
  },
  {
    title: "E-commerce Redesign and CRO",
    slug: "glow-beauty",
    legacyId: "3",
    client: "Glow Beauty",
    industry: "Beauty",
    platform: "Shopify Plus",
    services: ["UI/UX", "CRO"],
    challenge:
      "High cart abandonment rates on mobile devices were costing the business significant revenue. The user interface was cluttered and navigation was confusing.",
    existingPlatform: "Shopify Plus",
    requirements: "Redesign the store around mobile shoppers and simplify checkout.",
    solution:
      "We designed a mobile-first experience focused on speed and simplicity, streamlined checkout, and applied a visual identity that matches the audience.",
    features: [
      { title: "Mobile-first layout", description: "Navigation and product pages are built for small screens first." },
      { title: "Shorter checkout", description: "Fewer steps between cart and payment." },
    ],
    integrations: [{ name: "Shopify Plus" }],
    results: [
      { label: "Conversion Rate", value: "+40%" },
      { label: "Mobile Sales", value: "+65%" },
      { label: "Cart Abandonment", value: "-25%" },
    ],
    technology: ["Shopify Plus", "Figma", "CRO"],
  },
  {
    title: "Custom Payment Gateway",
    slug: "payflow",
    legacyId: "4",
    client: "PayFlow",
    industry: "Fintech",
    platform: "Custom",
    services: ["Payments", "Security"],
    challenge:
      "The client needed to accept a specific set of cryptocurrencies and local payment methods that were not supported by standard gateways.",
    existingPlatform: "Custom checkout",
    requirements: "Accept cryptocurrency and local payment methods with PCI-conscious handling and fraud checks.",
    solution:
      "We built a custom gateway integration that connects to multiple payment processors, with PCI-conscious handling and fraud detection.",
    features: [
      { title: "Multiple processors", description: "One checkout can route crypto and local payment methods." },
      { title: "Fraud checks", description: "Transactions are screened before they are accepted." },
    ],
    integrations: [{ name: "Payment processors" }],
    results: [
      { label: "Transaction Success", value: "99.9%" },
      { label: "Currencies", value: "50+" },
      { label: "Fraud Rate", value: "< 0.1%" },
    ],
    technology: ["Node.js", "API", "Security"],
  },
  {
    title: "High-Traffic Dashboard",
    slug: "datadash",
    legacyId: "5",
    client: "DataDash",
    industry: "SaaS",
    platform: "React",
    services: ["Product engineering", "Data visualization"],
    challenge:
      "Rendering large datasets in the browser was causing the application to freeze, leading to a poor user experience for enterprise clients.",
    existingPlatform: "React dashboard",
    requirements: "Visualize large datasets without freezing the browser.",
    solution:
      "We used Web Workers for data processing and virtualization so only visible points render, with D3.js for the charts.",
    features: [
      { title: "Virtualized rendering", description: "Only the rows and points on screen are drawn." },
      { title: "Background processing", description: "Heavy calculations run off the main thread." },
    ],
    integrations: [{ name: "D3.js" }],
    results: [
      { label: "Data Points", value: "1M+" },
      { label: "Load Time", value: "0.5s" },
      { label: "User Satisfaction", value: "4.9/5" },
    ],
    technology: ["React", "D3.js", "Web Workers"],
  },
];

export async function seedContent(payload) {
  await seedSettings(payload);
  await seedHubs(payload);
  await seedCaseStudies(payload);
}

async function seedSettings(payload) {
  const current = await payload.findGlobal({ slug: "siteSettings" });
  if (current?.organizationName) return;
  await payload.updateGlobal({
    slug: "siteSettings",
    data: {
      organizationName: organizationFallback.organizationName,
      siteUrl: organizationFallback.siteUrl,
      email: organizationFallback.email,
      telephone: organizationFallback.telephone,
      streetAddress: organizationFallback.streetAddress,
      addressLocality: organizationFallback.addressLocality,
      addressRegion: organizationFallback.addressRegion,
      postalCode: organizationFallback.postalCode,
      addressCountry: organizationFallback.addressCountry,
      sameAs: organizationFallback.sameAs.map((url) => ({ url })),
    },
  });
}

const hubCopy = {
  solutionsHub: {
    heading: "Ecommerce solutions",
    intro: "Development, migration, and support for Shopify, BigCommerce, and WooCommerce stores.",
    supporting:
      "Choose the option closest to your project, or contact us and we will point you in the right direction.",
  },
  industriesHub: {
    heading: "Industries we build for",
    intro: "We design, migrate, and support ecommerce stores and websites for businesses in different industries.",
    supporting: "Tell us about your market, and we will explain how we would approach your project.",
  },
};

// Earlier seeds stored editor instructions as public copy. Only text that still
// matches those strings exactly is replaced, so edits made in the CMS are kept.
const legacyHubCopy = {
  solutionsHub: {
    intro:
      "Service, migration, and partner pages for Shopify, BigCommerce, and WooCommerce. Each page is published from the CMS when the copy is complete, so empty URLs are never added to the site.",
    supporting:
      "Use this hub to compare build, migration, redesign, speed, app, and white-label engagements. New pages appear here when an editor marks them for the solutions hub and publishes them.",
  },
  industriesHub: {
    intro:
      "Industry pages explain how Agile Digital Edge designs, migrates, and supports ecommerce for a specific market. A page is added by publishing an Industry document, not by shipping new code.",
    supporting:
      "Each industry page can link to related services and case studies. Until those documents are published, this hub stays a single, complete introduction rather than a list of empty links.",
  },
};

async function seedHubs(payload) {
  for (const slug of Object.keys(hubCopy)) {
    const current = await payload.findGlobal({ slug });
    if (!current?.heading) {
      await payload.updateGlobal({ slug, data: hubCopy[slug] });
      continue;
    }
    const data = {};
    for (const field of ["intro", "supporting"]) {
      if (current[field] === legacyHubCopy[slug][field]) data[field] = hubCopy[slug][field];
    }
    if (Object.keys(data).length) await payload.updateGlobal({ slug, data });
  }

  const audit = await payload.findGlobal({ slug: "auditPage" });
  if (!audit?.heading) {
    await payload.updateGlobal({
      slug: "auditPage",
      data: {
        heading: "Free ecommerce audit",
        intro:
          "Tell us about the store, the platform, and what needs to change. We review the request and reply with a practical next step for Shopify, BigCommerce, WooCommerce, or a migration.",
        submitLabel: "Request the audit",
      },
    });
  }
}

async function seedCaseStudies(payload) {
  const existing = await payload.find({ collection: "caseStudies", limit: 1, depth: 0 });
  if (existing.totalDocs > 0) return;

  const created = [];
  for (const story of stories) {
    const { legacyId, ...data } = story;
    const doc = await payload.create({
      collection: "caseStudies",
      data: {
        ...data,
        cta: {
          heading: `Start a project like ${story.client}`,
          body: "Share the platform, the current store, and the outcome you need.",
          buttonLabel: "Request a free audit",
          buttonHref: "/free-ecommerce-audit",
        },
        _status: "published",
      },
    });
    created.push({ ...doc, legacyId });
  }

  for (const doc of created) {
    await payload.update({
      collection: "caseStudies",
      id: doc.id,
      data: {
        related: created.filter((item) => item.id !== doc.id).slice(0, 2).map((item) => item.id),
        _status: "published",
      },
    });
  }
}


export { stories };
