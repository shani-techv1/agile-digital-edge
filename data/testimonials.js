// Real client reviews for the homepage. The section stays hidden on the live site until one is added.
// Add a review only after the client has approved the wording and how they are named:
// {
//   quote: "The client's own words.",
//   name: "Full name, or a role if they prefer privacy",
//   role: "Founder",
//   company: "Company name",
//   country: "India",
//   service: "Shopify",                          // short: also used as a filter button
//   approvedOn: "2027-01-15",                     // required: the date the client agreed
//   caseStudyHref: "/case-studies/compressionz",  // optional
// }
export const testimonials = [];

// Set to true to see the design with placeholder cards in `npm run dev`. Never affects the live site.
const SHOW_PREVIEW = false;

// Fifty layout placeholders for that preview.
const PLACEHOLDER_TEXT = [
  "The client's review goes here. Two or three sentences are plenty: the problem, the work, and what is easier now.",
  "A short review looks like this.",
  "A longer review also fits. The client might explain why they chose you, how you kept them informed, how you handled a change along the way, and whether they would work with you again. The card grows to fit the words.",
  "One honest detail says more than general praise. Ask the client what they would tell a friend.",
  "This space suits a review about support after launch, such as how quickly a question was answered.",
  "This card shows a medium review. The client can mention the project, the people they spoke to, and one thing that went better than they expected.",
  "Ask what nearly stopped them from hiring you. The answer often makes the most useful review.",
];
const PLACEHOLDER_SERVICES = ["Shopify", "WordPress", "Mobile apps", "SEO", "Automation", "Web development"];
const PLACEHOLDER_COUNTRIES = ["India", "United States", "United Kingdom", "Australia", "Canada"];
const samples = Array.from({ length: 50 }, (_, index) => ({
  quote: PLACEHOLDER_TEXT[index % PLACEHOLDER_TEXT.length],
  name: `Client ${index + 1}`,
  role: "Role",
  company: "Company",
  country: PLACEHOLDER_COUNTRIES[index % PLACEHOLDER_COUNTRIES.length],
  service: PLACEHOLDER_SERVICES[index % PLACEHOLDER_SERVICES.length],
  sample: true,
}));

export function visibleTestimonials(list = testimonials, environment = process.env.NODE_ENV, preview = SHOW_PREVIEW) {
  const approved = list.filter((item) => item.approvedOn && !item.sample);
  if (approved.length) return approved;
  return preview && environment === "development" ? samples : [];
}
