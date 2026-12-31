// Named client projects, taken from our own project documents and checked against the live sites.
// Rules for this file: describe the work, not results we hold no figures for. No rankings, traffic
// or sales claims, no payment terms, no preview links, no health claims made on a client's behalf.
// Stories written in the CMS are listed after these.
// Held back: Joe Dirt Fireworks. The document describes a move to Shopify, but the live store
// runs on WooCommerce. Add it once that is explained.
const shot = (file, caption, alt) => ({ id: file, imageUrl: `/case-studies/${file}.webp`, caption, alt });

export const caseStudies = [
  {
    slug: "high-quality-transfers",
    client: "High Quality Transfers",
    title: "A Shopify store with live print previews and custom pricing",
    seoTitle: "Custom Shopify App and Theme: High Quality Transfers",
    seoDescription:
      "How we built a custom Shopify theme and a private app for High Quality Transfers, so shoppers can upload artwork, preview the print and see the price.",
    industry: "Custom printing",
    platform: "Shopify",
    existingPlatform: "Shopify with a basic theme",
    duration: "4 months",
    liveUrl: "https://highqualitytransfers.com/",
    card: "A custom theme and a private app that previews uploaded artwork and works out the price.",
    challenge:
      "High Quality Transfers sells printed transfers and stickers, and many orders start with the customer's own artwork. The old store could not show a preview of the print or change the price to match the design. Standard Shopify variants were too limited for the pricing rules, and there was no tidy way to keep the details of each custom order.",
    solution:
      "We built a custom theme and a private Shopify app side by side, instead of stacking third-party customizer apps. The theme took about a month and a half and the app four months, with testing running throughout.",
    features: [
      { title: "Live preview", description: "Shoppers upload a design and see how the print will look before they order." },
      { title: "Prices that update", description: "The app recalculates the price as the customer changes the design options." },
      { title: "Production details kept with the order", description: "Custom order data is stored in a set structure, ready for the print team." },
      { title: "Checked uploads", description: "Images are validated and compressed, so large files do not slow the page." },
      { title: "Custom theme", description: "Mobile-first product and collection templates, built without a heavy page builder." },
    ],
    outcome:
      "The store can now sell made-to-order prints with its own pricing rules, and new options can be added to the app without replacing the theme.",
    technology: ["Shopify", "React", "Shopify Polaris"],
    services: ["shopify-app", "shopify-development", "ui-ux-design"],
    screenshots: [
      shot("high-quality-transfers", "After", "High Quality Transfers homepage with a sticker banner and product menu"),
      shot("high-quality-transfers-before", "Before", "Earlier High Quality Transfers homepage with a logo and one product image"),
    ],
  },
  {
    slug: "pharmmaex",
    client: "PharmmaEx",
    title: "Moving a pharmaceutical exhibition from static HTML to Next.js",
    seoTitle: "Next.js Event Website Case Study: PharmmaEx",
    seoDescription:
      "How we rebuilt the PharmmaEx exhibition website in React and Next.js, with event pages, exhibitor sections and registration in place of static HTML.",
    industry: "Exhibitions and events",
    platform: "Next.js",
    existingPlatform: "Static HTML",
    duration: "About 8 weeks",
    liveUrl: "https://pharmmaex.com/",
    card: "A static event site rebuilt in Next.js with event pages and exhibitor registration.",
    challenge:
      "PharmmaEx runs pharmaceutical exhibitions. Its first website was a set of static HTML pages. Every change meant editing code, search engines had little structure to work with, and exhibitors had no proper way to register.",
    solution:
      "We rebuilt the site in React and Next.js. Pages are rendered on the server, so visitors and search engines receive the full content straight away. Two weeks went on discovery and structure, two on interface planning, three on the main build, and one on tuning, testing and launch.",
    features: [
      { title: "Event pages", description: "Each event uses the same page structure, so a new city or date does not need a new design." },
      { title: "Exhibitor sections", description: "Exhibitor content is managed as data instead of fixed page markup." },
      { title: "Registration", description: "Visitors can pre-register and companies can apply to exhibit." },
      { title: "Search basics", description: "Page metadata, a sitemap and structured data are part of the build." },
      { title: "Lighter pages", description: "Code is split by page, and images are resized and loaded when needed." },
    ],
    outcome:
      "The organisers have one site for registration, exhibitor applications and event information, with room to add more events.",
    technology: ["Next.js", "React", "Node.js"],
    services: ["nextjs-development", "react-development", "web-development"],
    screenshots: [shot("pharmmaex-2027", "", "PharmmaEx homepage with event dates and registration buttons")],
  },
  {
    slug: "compressionz",
    client: "CompressionZ",
    title: "Better collections and less bot traffic for a sportswear store",
    seoTitle: "Shopify Redesign and Security Case Study: CompressionZ",
    seoDescription:
      "How we reworked the CompressionZ Shopify store with custom collection pages, clearer navigation, on-page SEO and protection against automated traffic.",
    industry: "Sportswear ecommerce",
    platform: "Shopify",
    existingPlatform: "Shopify with standard collection pages",
    duration: "Delivered in phases",
    liveUrl: "https://compressionz.com/",
    card: "Custom collection pages, clearer navigation and protection against bots.",
    challenge:
      "CompressionZ sells compression wear. The standard collection pages did not suit the way the team wanted to present products, and shoppers were dropping off while browsing. Bots and automated attacks were also slowing the store and distorting its analytics.",
    solution:
      "We started with a review of the store, its navigation and its traffic. The interface and the collection pages came next, followed by SEO work. Security rules were set up with ongoing monitoring.",
    features: [
      { title: "Custom collection pages", description: "Built with Shopify theme extensions, using layout blocks the team can rearrange." },
      { title: "Filtering and sorting", description: "Products are grouped more clearly and are easier to narrow down." },
      { title: "On-page SEO", description: "Headings, metadata, collection copy and internal links were reorganised." },
      { title: "Bot protection", description: "Traffic filtering, rate limits and stronger form protection." },
    ],
    outcome:
      "The team can arrange collections around its own merchandising plans, and the store has rules in place to filter automated traffic.",
    technology: ["Shopify", "Shopify theme extensions"],
    services: ["shopify-development", "ecommerce-development", "technical-seo"],
    screenshots: [
      shot("compressionz", "After", "CompressionZ homepage with a sportswear banner and product categories"),
      shot("compressionz-before", "Before", "Earlier CompressionZ homepage with a beach banner and three product groups"),
    ],
  },
  {
    slug: "armadillo-coffee-roasters",
    client: "Armadillo Coffee Roasters",
    title: "From Wix to WordPress for an Austin coffee roaster",
    seoTitle: "Wix to WordPress Migration: Armadillo Coffee Roasters",
    seoDescription:
      "How we moved Armadillo Coffee Roasters from Wix to a custom WordPress theme with WooCommerce, covering design, content migration, testing and launch.",
    industry: "Food and drink",
    platform: "WordPress and WooCommerce",
    existingPlatform: "Wix",
    duration: "4 to 5 weeks",
    liveUrl: "https://armadilloroasters.com/",
    card: "A Wix site moved to a custom WordPress theme with a WooCommerce shop.",
    challenge:
      "Armadillo Coffee Roasters had outgrown its Wix site. The team wanted control over its content, more freedom in how products are shown, faster pages and a site it could keep building on.",
    solution:
      "We finished the design in Figma, turned it into responsive HTML, and then built it as a custom WordPress theme. Content was moved from Wix in a planned order, and WooCommerce was added for products and orders.",
    features: [
      { title: "Custom theme", description: "Built without a page builder, so there is less to load and maintain." },
      { title: "WooCommerce shop", description: "The team manages products from the WordPress dashboard." },
      { title: "Content migration", description: "Pages and products were moved from Wix into structured content types." },
      { title: "Speed work", description: "Compressed images, lazy loading and smaller scripts." },
    ],
    outcome:
      "The roaster manages its own content and products, on a platform that can take on wholesale features later.",
    technology: ["WordPress", "WooCommerce", "Figma", "HTML", "CSS", "JavaScript"],
    services: ["wordpress-development", "woocommerce-development", "cms-migration", "wix-to-wordpress-migration"],
    screenshots: [shot("armadillo-coffee-roasters", "", "Armadillo Coffee Roasters homepage with a Shop Coffee button")],
  },
  {
    slug: "sundance-yoga",
    client: "Sundance Yoga Studio",
    title: "Rebuilding a slow yoga website with booking that works",
    seoTitle: "WordPress Rebuild and Booking Case Study: Sundance Yoga",
    seoDescription:
      "How we rebuilt a slow WordPress site for Sundance Yoga Studio in three weeks, with a light custom theme and a tested class booking journey.",
    industry: "Health and fitness",
    platform: "WordPress",
    existingPlatform: "WordPress with a heavy theme and many plugins",
    duration: "3 weeks",
    card: "A slow site with a failing booking plugin, rebuilt as a light custom theme.",
    challenge:
      "The studio's WordPress site was slow, and its plugins conflicted with each other. The class booking plugin was unreliable, so people gave up partway through booking.",
    solution:
      "We recommended a clean rebuild over patching old code. We mapped the class schedule and booking journey first, built the pages in light HTML for the client to review, and then turned them into a custom WordPress theme. We compared several booking plugins before choosing one.",
    features: [
      { title: "Light custom theme", description: "No heavy page builder and fewer plugins to conflict." },
      { title: "Tested booking journey", description: "Booking was checked from start to finish before launch." },
      { title: "Mobile layouts", description: "Designed for phones first." },
      { title: "Client review stage", description: "The studio approved working HTML pages before the WordPress build began." },
    ],
    outcome:
      "The studio received a lighter website and a booking process that had been tested end to end. The studio has since moved to a different website, so the screenshot shows the version we delivered.",
    technology: ["WordPress", "HTML", "CSS", "JavaScript"],
    services: ["wordpress-development", "website-maintenance", "ui-ux-design"],
    screenshots: [shot("sundance-yoga", "The version we delivered", "Sundance Yoga Studio website with class programs and a Book Now button")],
  },
  {
    slug: "get-well-natural",
    client: "Get Well Natural",
    title: "A custom BigCommerce theme for a natural health store",
    seoTitle: "BigCommerce Theme Case Study: Get Well Natural",
    seoDescription:
      "How we built a custom BigCommerce theme for Get Well Natural in three weeks, with clearer categories, better mobile pages and a simpler checkout path.",
    industry: "Health products ecommerce",
    platform: "BigCommerce",
    existingPlatform: "BigCommerce with a generic theme",
    duration: "3 weeks",
    liveUrl: "https://getwellnatural.com/",
    card: "A three-week custom theme with clearer categories and product pages.",
    challenge:
      "Get Well Natural sells herbal and dietary products. The old store was crowded, its categories were hard to follow, and pages were not designed for phones. Shoppers struggled to find a product and the information they needed about it.",
    solution:
      "We replaced the theme instead of adjusting it. After a short audit, we spent two weeks on the theme and one on SEO and the buying journey.",
    features: [
      { title: "Clearer categories", description: "Navigation and filters follow the way shoppers look for products." },
      { title: "Product pages", description: "Prices, details and the next step are easier to see." },
      { title: "Mobile-first theme", description: "Light templates built for BigCommerce." },
      { title: "On-page SEO", description: "Reworked headings, metadata and internal links." },
    ],
    outcome: "The store has its own theme, a clearer catalog and pages that work properly on a phone.",
    technology: ["BigCommerce"],
    services: ["bigcommerce-development", "ecommerce-development", "ui-ux-design"],
    screenshots: [
      shot("get-well-natural", "After", "Get Well Natural homepage with a wide banner, search and category menu"),
      shot("get-well-natural-before", "Before", "Earlier Get Well Natural homepage with crowded columns of links and products"),
    ],
  },
  {
    slug: "dr-restivo",
    client: "Dr. Restivo",
    title: "A Shopify redesign for a wellness brand",
    seoTitle: "Shopify Store Redesign Case Study: Dr. Restivo",
    seoDescription:
      "How we redesigned the Dr. Restivo Shopify store in six weeks, with new product and collection templates, mobile layouts and a clearer page structure.",
    industry: "Health and wellness ecommerce",
    platform: "Shopify",
    existingPlatform: "Shopify with a basic theme",
    duration: "About 6 weeks",
    liveUrl: "https://drrestivo.com/",
    card: "New product and collection templates, mobile layouts and page structure.",
    challenge:
      "Dr. Restivo sells weight management products and programs in a crowded market. The old store had no clear visual order, its product pages did not guide shoppers, and its page structure gave search engines little to work with.",
    solution:
      "We reviewed the store and its search terms, redesigned the main pages, and then built the design into a customised Shopify theme. SEO work, testing and client approval came before launch.",
    features: [
      { title: "New design", description: "A clean layout with one clear next step on each page." },
      { title: "Product and collection templates", description: "Consistent pages the team can reuse for new products." },
      { title: "Structured data and indexing", description: "Product details are described in a form search engines can read." },
      { title: "Mobile shopping", description: "Layouts were checked on phones before launch." },
    ],
    outcome: "The brand has a consistent store design and reusable templates for adding products.",
    technology: ["Shopify", "HTML", "CSS"],
    services: ["shopify-development", "ui-ux-design", "technical-seo"],
    screenshots: [shot("dr-restivo", "", "Dr. Restivo homepage with a consultation link and search bar")],
  },
  {
    slug: "2020-cdl-training",
    client: "2020 CDL Training",
    title: "Local pages and safer lead forms for a truck driving school",
    seoTitle: "WordPress Plugin and Local SEO Case Study: CDL School",
    seoDescription:
      "How we improved the 2020 CDL Training website in four weeks with clearer course pages, state landing pages and a custom WordPress plugin for enquiries.",
    industry: "Education and training",
    platform: "WordPress",
    existingPlatform: "WordPress with basic contact forms",
    duration: "4 weeks",
    liveUrl: "https://2020cdltraining.com/",
    card: "State landing pages and a custom WordPress plugin for handling enquiries.",
    challenge:
      "2020 CDL Training teaches people to drive commercial trucks. The site did not explain its courses clearly or cover the areas it serves. Its basic forms were hard to track, attracted spam and raised security concerns.",
    solution:
      "We compared the competition in each target state, reorganised the course pages, added state landing pages, and wrote a WordPress plugin to handle enquiries.",
    features: [
      { title: "Course pages", description: "Each program is explained separately, with clear ways to enroll or ask a question." },
      { title: "State landing pages", description: "Local pages with their own headings, metadata and links." },
      { title: "Custom enquiry plugin", description: "Checks each submission, filters spam and stores leads in the admin area." },
      { title: "Mobile layout", description: "Course details and contact buttons are easy to reach on a phone." },
    ],
    outcome: "Staff can see and manage enquiries in one place, and prospective students can find the right course faster.",
    technology: ["WordPress", "Custom WordPress plugin"],
    services: ["wordpress-development", "/services/seo", "web-development"],
    screenshots: [shot("2020-cdl-training", "", "2020 CDL Training homepage with Call Now and Book Now buttons")],
  },
  {
    slug: "activate-fire-safety",
    client: "Activate Fire Safety",
    title: "Clearer enquiry paths for a fire safety company",
    seoTitle: "WordPress Redesign Case Study: Activate Fire Safety",
    seoDescription:
      "How we redesigned the Activate Fire Safety website in four weeks, with separate paths for homes and businesses, quote requests and faster pages.",
    industry: "Fire safety",
    platform: "WordPress",
    existingPlatform: "WordPress",
    duration: "4 weeks",
    liveUrl: "https://activatefiresafety.com/",
    card: "Separate paths for individual and business customers, with quote requests.",
    challenge:
      "Activate Fire Safety serves both individuals and commercial customers in Calgary and Edmonton. The old site treated them the same. Forms were easy to miss, larger jobs had no clear route to a quote, and pages were slow.",
    solution:
      "We mapped what each type of customer needs, then changed the navigation, page layouts and forms around those two journeys. SEO and speed work followed in the final week.",
    features: [
      { title: "Two customer paths", description: "Individuals and businesses can each find the right next step." },
      { title: "Quote requests", description: "Commercial customers can ask for a price through a structured form." },
      { title: "Better form placement", description: "Contact options appear where people make a decision." },
      { title: "Speed work", description: "Compressed images, deferred scripts and fewer plugins." },
    ],
    outcome: "Quote requests arrive in a consistent format, and both types of customer have a clear route to make contact.",
    technology: ["WordPress", "WooCommerce"],
    services: ["wordpress-development", "ui-ux-design", "technical-seo"],
    screenshots: [
      shot("activate-fire-safety", "After", "Activate Fire Safety homepage with buttons for inspections, reports and a guide"),
      shot("activate-fire-safety-before", "Before", "Earlier Activate Fire Safety homepage with a fire engine photo"),
    ],
  },
  {
    slug: "agreed-technologies",
    client: "Agreed Technologies",
    title: "A clearer website for a digital services company",
    seoTitle: "Website Redesign and SEO Case Study: Agreed Technologies",
    seoDescription:
      "How we restructured the Agreed Technologies website with clearer service pages, content planned for the US and India, simpler forms and faster loading.",
    industry: "Digital services",
    platform: "WordPress",
    existingPlatform: "WordPress",
    duration: "4 weeks",
    liveUrl: "https://agreedtechnologies.com/",
    card: "Service pages, content and forms reorganised for two markets.",
    challenge:
      "Agreed Technologies sells digital services in the United States and India. Visitors could not easily tell which services were on offer, the content was not organised for either market, and pages loaded slowly.",
    solution:
      "We checked the navigation, search terms and page speed first. Then we redesigned the service pages, planned content for each country, and worked on performance alongside the build.",
    features: [
      { title: "Service pages", description: "Each service has its own page and a clear purpose." },
      { title: "Content for two markets", description: "Headings, metadata and links planned around US and Indian searches." },
      { title: "Shorter enquiry process", description: "Forms sit on the service pages and ask for less." },
      { title: "Page speed", description: "Work on loading, layout movement and response time." },
    ],
    outcome: "Visitors can see what the company offers and enquire from the page they are reading.",
    technology: ["WordPress"],
    services: ["wordpress-development", "/services/seo", "technical-seo"],
    screenshots: [shot("agreed-technologies", "", "Agreed Technologies homepage with strategy call and quote buttons")],
  },
  {
    slug: "mental-health-first",
    client: "Mental Health First",
    title: "A simpler way to book mental health appointments",
    seoTitle: "Booking Website Case Study: Mental Health First",
    seoDescription:
      "How we redesigned the Mental Health First website in four weeks, with fewer booking steps, clearer service pages and layouts that work on a phone.",
    industry: "Healthcare",
    platform: "WordPress",
    existingPlatform: "WordPress",
    duration: "4 weeks",
    liveUrl: "https://mentalhealthfirst.net/",
    card: "Fewer booking steps, clearer service pages and better mobile layouts.",
    challenge:
      "Mental Health First takes appointments through its website. The old site gave little guidance on what to do next, the booking steps were unclear, and pages were awkward to use on a phone.",
    solution:
      "We traced the journey from finding a service to confirming a booking, and noted where people were likely to stop. The new design removes steps and keeps the booking button in view.",
    features: [
      { title: "Shorter booking process", description: "Fewer steps and a simpler form." },
      { title: "Clearer availability", description: "The calendar and appointment details are easier to read." },
      { title: "Confirmation step", description: "Visitors can see that their booking has gone through." },
      { title: "Mobile layouts", description: "Booking was designed for small screens as well as desktops." },
    ],
    outcome: "Visitors can move from reading about a service to booking it without searching for the next step.",
    technology: ["WordPress"],
    services: ["wordpress-development", "ui-ux-design", "web-development"],
    screenshots: [shot("mental-health-first", "", "Mental Health First homepage with a Book Appointment button")],
  },
  {
    slug: "staying-alivee",
    client: "Staying Alivee",
    title: "Two wellness websites merged into one",
    seoTitle: "Website Merger and Booking Case Study: Staying Alivee",
    seoDescription:
      "How we merged two Staying Alivee websites into one in three weeks, with 301 redirects, a single design and a connected third-party booking system.",
    industry: "Wellness",
    platform: "WordPress and Elementor",
    existingPlatform: "Two separate websites",
    duration: "3 weeks",
    liveUrl: "https://www.stayingalivee.com/",
    card: "Two sites combined, with redirects and a connected booking system.",
    challenge:
      "Staying Alivee ran two websites. Customers saw two versions of the same business, search engines had to choose between them, and the booking system was poorly connected.",
    solution:
      "We listed the content on both sites, decided what to keep, and planned a redirect for the old addresses before building. The merged site was then connected to the client's booking provider and tested.",
    features: [
      { title: "One website", description: "Services, navigation and branding brought together." },
      { title: "Redirect plan", description: "Old addresses lead to the matching new page through 301 redirects." },
      { title: "Booking connection", description: "The third-party booking system works inside the new pages." },
      { title: "Speed work", description: "Duplicate files removed, images compressed and scripts deferred." },
    ],
    outcome: "The business has one site to maintain and one place to send customers for bookings.",
    technology: ["WordPress", "Elementor"],
    services: ["website-migration-seo", "wordpress-development", "website-maintenance"],
    screenshots: [shot("staying-alivee", "", "Staying Alivee homepage with a Book Your Session button")],
  },
];

export const caseStudyBySlug = Object.fromEntries(caseStudies.map((story) => [story.slug, story]));

// Named projects that used a service, for the service page to link to.
export const caseStudiesFor = (service, limit = 3) =>
  caseStudies.filter((story) => story.services.includes(service)).slice(0, limit);
