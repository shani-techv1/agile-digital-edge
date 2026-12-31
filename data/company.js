// Single source of truth for company details shown across the site.
export const company = {
  name: "Agile Digital Edge",
  legalName: "Agile Digital Edge Pvt Ltd",
  description:
    "Agile Digital Edge is a software development and digital marketing company. It builds websites, mobile apps, online stores and AI-powered tools for businesses, and works as a white-label and offshore development partner for digital agencies.",
  email: "hello@agiledigitaledge.com",
  phoneDisplay: "+1 (504) 414-7118",
  phoneHref: "tel:+15044147118",
  // Where the company and its team are based. Add the street address once it is ready to publish.
  address: {
    streetAddress: "",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "",
    addressCountry: "IN",
  },
  addressDisplay: "Noida, Uttar Pradesh, India",
  // For post only. This is not an office, so it must not be described as one or used in structured data.
  usMailingAddress: {
    streetAddress: "5 Penn Plaza",
    display: "5 Penn Plaza, New York, NY 10001, US",
  },
  // Markets the company works with remotely. These are service areas, not office locations.
  serviceAreas: ["United States", "Australia", "United Kingdom", "Canada", "Singapore", "India", "United Arab Emirates"],
  expertise: [
    "Web development",
    "White-label software development",
    "Offshore software development",
    "CMS migration",
    "WordPress development",
    "Shopify app development",
    "Ecommerce development",
    "Mobile app development",
    "AI automation",
    "Search engine optimization",
  ],
  // Only list profiles the company controls. An icon is rendered for each entry.
  socialProfiles: [
    { network: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/agile-digital-edge/" },
    { network: "instagram", label: "Instagram", url: "https://www.instagram.com/agile_digitaledge/" },
  ],
  // Leave empty until confirmed against company records.
  // Once filled in, it appears on the Privacy Policy and Terms & Conditions pages.
  registeredOffice: "",
};
