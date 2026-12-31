const BLOG = "https://blog.agiledigitaledge.com";

// Links from service pages to blog articles. Set `live: true` once an article from
// seo-content/blog is published, and its links appear on every page that lists it.
export const blogPosts = {
  "cms-migration": { live: true, title: "CMS migration: the complete guide", description: "Planning, content mapping, redirects, testing and launch, stage by stage." },
  "migrate-to-wordpress-from-another-cms": { live: true, title: "Why migrate to WordPress from another CMS?", description: "Seven reasons to move, and when WordPress is the wrong choice." },
  "how-to-optimize-a-wordpress-website-for-seo-and-ai-search-in-2026": { live: true, title: "Optimize WordPress for SEO and AI search", description: "Practical settings and content changes for search engines and AI tools." },
  "why-is-your-wordpress-website-slow": { live: true, title: "Why is your WordPress website slow?", description: "Common causes of a slow site and how to find yours." },
  "wordpress-seo-checklist": { live: true, title: "WordPress SEO checklist", description: "Seven steps to check on any WordPress website." },
  "wordpress-website-development-in-2026-a-complete-guide-for-businesses": { live: true, title: "WordPress development guide for businesses", description: "What a WordPress build involves and what to decide first." },
  "shopify-vs-shopify-plus-which-is-better-for-quantity-based-discounts": { live: true, title: "Shopify vs Shopify Plus for quantity discounts", description: "Which plan handles volume pricing better." },
  "why-shopify-is-one-of-the-best-platform": { live: true, title: "Why businesses choose Shopify", description: "Where Shopify fits well and what to plan for." },
  "ai-and-human-creativity-how-they-can-work-together": { live: true, title: "AI and human creativity", description: "Where AI helps creative work and where people should decide." },
  "outsource-web-development-australian-agencies": { live: false, title: "How Australian agencies can outsource web development", description: "Scope, time zones, contracts and a safe first project." },
  "choose-white-label-development-partner-india": { live: false, title: "How to choose a white-label development partner in India", description: "Questions, warning signs and a scoring sheet." },
  "white-label-vs-in-house-development": { live: false, title: "White-label development vs an in-house team", description: "Cost, control and when each model works." },
  "offshore-development-costs-india-us-businesses": { live: false, title: "Offshore development costs in India", description: "What drives the price for US businesses." },
  "scale-digital-agency-without-hiring-developers": { live: false, title: "Scale an agency without hiring developers", description: "Capacity planning for agency owners." },
  "dedicated-team-vs-project-based-outsourcing": { live: false, title: "Dedicated team vs project-based outsourcing", description: "How to pick the right engagement model." },
  "migrate-custom-cms-to-wordpress": { live: false, title: "How to migrate a custom CMS to WordPress", description: "Extraction, content modeling, redirects and cutover." },
  "website-migration-seo-checklist": { live: false, title: "Website migration SEO checklist", description: "What to check before, during and after launch." },
  "cms-migration-cost": { live: false, title: "How much does CMS migration cost?", description: "The eight factors that set the price." },
  "cms-migration-mistakes": { live: false, title: "Common CMS migration mistakes", description: "What goes wrong and how to prevent it." },
  "migrate-large-content-website-to-wordpress": { live: false, title: "Migrate a large content website to WordPress", description: "Batching, delta imports and archive decisions." },
  "choose-cms-migration-company": { live: false, title: "How to choose a CMS migration company", description: "Evidence to ask for before you sign." },
  "custom-shopify-app-development-cost": { live: false, title: "Custom Shopify app development cost and process", description: "Scope drivers and stages." },
  "shopify-vs-woocommerce": { live: false, title: "Shopify vs WooCommerce for growing stores", description: "Ownership, cost and flexibility compared." },
  "when-shopify-store-needs-custom-app": { live: false, title: "When does a Shopify store need a custom app?", description: "Signals that an off-the-shelf app is no longer enough." },
  "ecommerce-website-maintenance-checklist": { live: false, title: "Ecommerce website maintenance checklist", description: "Weekly, monthly and quarterly tasks." },
  "ai-automation-examples-small-business": { live: false, title: "AI automation examples for small businesses", description: "Tasks worth automating and tasks to leave alone." },
  "custom-ai-chatbot-cost": { live: false, title: "How much does a custom AI chatbot cost?", description: "Build cost, running cost and scope." },
  "integrate-ai-into-existing-application": { live: false, title: "How to integrate AI into an existing application", description: "Architecture, data and safeguards." },
  "ai-workflow-automation-digital-agencies": { live: false, title: "AI workflow automation for digital agencies", description: "Where automation saves account and delivery time." },
  "mobile-app-development-cost": { live: false, title: "How much does it cost to develop a mobile app?", description: "Scope, platforms and running costs." },
  "flutter-vs-react-native-startups": { live: false, title: "Flutter vs React Native for startups", description: "How to choose for a first release." },
  "nextjs-vs-wordpress-business-websites": { live: false, title: "Next.js vs WordPress for business websites", description: "Editing, cost and performance compared." },
  "choose-software-development-company-india": { live: false, title: "How to choose a software development company in India", description: "A due diligence process for overseas buyers." },
  // Files for these are in seo-content/ai-project-rescue.
  "built-app-with-ai-what-next": { live: false, title: "I built an app with AI. What next?", description: "How to judge where the app stands and choose the next step." },
  "finish-website-created-with-chatgpt": { live: false, title: "How to finish a website made with ChatGPT", description: "From loose files to a published site with working forms." },
  "can-developer-fix-ai-generated-code": { live: false, title: "Can a developer fix AI-generated code?", description: "What repair involves, and when replacing a part makes sense." },
  "lovable-app-stuck-what-to-check": { live: false, title: "Lovable app stuck? What to check next", description: "Login, access rules, email and publishing checks in order." },
  "ai-mvp-to-production-ready-product": { live: false, title: "From AI-generated MVP to production", description: "The gaps to close before real users arrive." },
  "ai-generated-website-not-ranking-google": { live: false, title: "Why an AI-built website is not ranking", description: "Tell indexing, ranking and click problems apart." },
  "common-problems-ai-generated-websites-apps": { live: false, title: "Common problems in AI-built websites and apps", description: "Twelve faults, how to spot them and what to do." },
  "cost-to-complete-unfinished-application": { live: false, title: "Cost to complete an unfinished application", description: "What sets the price, and how to get a useful estimate." },
  "when-to-hire-developer-for-ai-project": { live: false, title: "When to hire a developer for an AI project", description: "Signs that you need help, and when you can carry on alone." },
  "ai-app-works-locally-fails-after-deployment": { live: false, title: "App works locally but fails after deployment", description: "A stage-by-stage way to find the difference." },
  "take-over-existing-software-project": { live: false, title: "Choose a developer to take over a project", description: "Questions, access and a safe handover." },
  "ai-website-builder-vs-professional-developer": { live: false, title: "AI website builder or professional developer?", description: "Where each fits, and how to combine them." },
  "review-ai-generated-app-before-launch": { live: false, title: "How to review an AI-built app before launch", description: "Tests you can run without reading code." },
  "mvp-launch-checklist-non-technical-founders": { live: false, title: "MVP launch checks for non-technical founders", description: "Accounts, data, payments and support before launch." },
  "why-ai-automation-keeps-failing": { live: false, title: "Why your AI automation keeps failing", description: "How to trace failed, repeated and wrong runs." },
};

export function articlesFor(slugs = []) {
  return slugs
    .filter((slug) => blogPosts[slug]?.live)
    .map((slug) => ({ href: `${BLOG}/${slug}/`, title: blogPosts[slug].title, description: blogPosts[slug].description }));
}
