// Line drawings on a 24 by 24 grid. DotArt turns them into dots.
export const SHAPES = {
  question: "M8 8.5a4 4 0 1 1 6 3.4c-1.4.8-2 1.6-2 3.1M12 19h.01",
  chat: "M4 5h16v11h-9l-4 4v-4H4zM8 9h8M8 12.5h5",
  check: "M12 2.5a9.5 9.5 0 1 0 .01 0zM7.5 12.5l3 3 6-6.5",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14",
  browser: "M3 5h18v14H3zM3 9h18M6 7h.01M8.5 7h.01M7 13h6M7 16h4",
  cart: "M3 4h2.5l2.5 11h10l2-8H6.3M9.5 18.5a1.2 1.2 0 1 0 .01 0M17 18.5a1.2 1.2 0 1 0 .01 0",
  bag: "M5 8h14l1 13H4zM8.5 11V7a3.5 3.5 0 0 1 7 0v4",
  phone: "M7 2.5h10v19H7zM11 18.5h2",
  search: "M10.5 4a6.5 6.5 0 1 0 .01 0zM15.2 15.2L21 21",
  trend: "M3 4v16h18M6.5 15.5l4-4 3.5 3 6-7M16 7.5h4v4",
  bot: "M5 8h14v11H5zM12 8V4.5M9 12.5v2M15 12.5v2M2.5 12v3M21.5 12v3",
  spark: "M12 3c.8 5 3.5 8 9 9-5.5 1-8.2 4-9 9-.8-5-3.5-8-9-9 5.5-1 8.2-4 9-9z",
  arrows: "M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4",
  cloud: "M7 18h10a4 4 0 0 0 .6-7.9A6 6 0 0 0 6.2 9.6 4.3 4.3 0 0 0 7 18z",
  wrench:
    "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
  people: "M9 5a3 3 0 1 0 .01 0zM3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a2.8 2.8 0 0 1 0 5.4M17 13.8a5 5 0 0 1 3.7 5.2",
  pen: "M4 20l1.2-4.8L16 4.4l3.6 3.6L8.8 18.8zM13.5 7l3.5 3.5",
  mail: "M3 5.5h18v13H3zM3 7l9 6.5L21 7",
  tag: "M3 4h8l10 10-7 7L3 11zM7.5 8.5h.01",
  clock: "M12 2.5a9.5 9.5 0 1 0 .01 0zM12 6.5v6l4 2.3",
  shield: "M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6zM8.5 12l2.5 2.5 4.5-5",
  pin: "M12 21.5c4.5-5 7-8.3 7-11.5a7 7 0 1 0-14 0c0 3.2 2.5 6.5 7 11.5zM12 7.5a2.5 2.5 0 1 0 .01 0z",
  list: "M5 3h14v18H5zM8.5 8h.01M11.5 8h4.5M8.5 12h.01M11.5 12h4.5M8.5 16h.01M11.5 16h4.5",
  flow: "M3 4h6v6H3zM15 14h6v6h-6zM6 10v4a3 3 0 0 0 3 3h6",
};

export const FAQ_SHAPES = ["chat", "check", "question"];

// The last shape is the one that stays.
const BY_GROUP = {
  "Agency partnerships": ["chat", "code", "people"],
  "Web development": ["pen", "code", "browser"],
  Ecommerce: ["browser", "bag", "cart"],
  "Mobile apps": ["pen", "code", "phone"],
  "Migration and support": ["browser", "cloud", "arrows"],
  "AI and automation": ["chat", "flow", "bot"],
  "Digital marketing": ["browser", "trend", "search"],
  "Social media": ["people", "trend", "chat"],
  "Design and content": ["spark", "browser", "pen"],
  "AI Project Rescue": ["spark", "wrench", "code"],
};

const BY_SLUG = {
  "shopify-development": ["cart", "code", "bag"],
  "shopify-app": ["bag", "flow", "code"],
  "react-development": ["browser", "flow", "code"],
  "website-maintenance": ["browser", "check", "wrench"],
  "cloud-solutions": ["code", "arrows", "cloud"],
  "ai-automation": ["mail", "bot", "flow"],
  "aeo-geo": ["question", "search", "spark"],
  "social-media-marketing": ["people", "trend", "chat"],
  "brand-strategy": ["people", "pen", "spark"],
  "instagram-reels-short-video": ["pen", "chat", "phone"],
  "influencer-marketing": ["chat", "spark", "people"],
  "grow-social-media-followers": ["phone", "people", "trend"],
  "meta-ads-management": ["phone", "tag", "trend"],
  "ugc-content": ["phone", "bag", "spark"],
  "email-marketing": ["pen", "people", "mail"],
  "ai-website-seo": ["spark", "browser", "search"],
  "ai-content-optimisation": ["spark", "search", "pen"],
  "automation-troubleshooting": ["spark", "wrench", "flow"],
  "app-completion": ["spark", "code", "phone"],
  "website-completion": ["code", "wrench", "browser"],
  "website-deployment-help": ["code", "browser", "cloud"],
};

// First match wins, so the most specific topics come first.
const BY_TOPIC = [
  [/cost|pric|budget|fee\b/i, "tag"],
  [/how long|date|timeline|time zones|first months/i, "clock"],
  [/secur|protect|privacy|rules|contract|ownership|rollback|risk/i, "shield"],
  [/location|where we are/i, "pin"],
  [/seo|rank|search|tool scores|checkout/i, "search"],
  [/prepare|question|brief|settle|decisions|receive|delivery|checks|need from you|included|to send/i, "list"],
  [/agenc|team|working with|engage|partner/i, "people"],
  [/migrat|moving|redirect|destination|multi-site/i, "arrows"],
  [/hosting|cloud|replit/i, "cloud"],
  [/\bAI\b|chatbot/i, "bot"],
  [/support|maintenance|repair|improv|upkeep/i, "wrench"],
  [/content|design|brand/i, "pen"],
  [/integration|forms|workflow|back end/i, "flow"],
  [/portfolio|build|develop/i, "browser"],
  [/catalog|store/i, "cart"],
];

export const shapeForTopic = (heading) => BY_TOPIC.find(([pattern]) => pattern.test(heading))?.[1] || "check";

export const shapesFor = (page) => BY_SLUG[page.slug] || BY_GROUP[page.group] || BY_GROUP["Agency partnerships"];
