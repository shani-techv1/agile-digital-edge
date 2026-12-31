export const siteMovePages = [
  {
    slug: "wix-to-wordpress-migration",
    group: "Migration and support",
    updated: "2026-12-31",
    name: "Wix to WordPress Migration",
    card: "Leave Wix for a WordPress site you own, with pages and search traffic protected.",
    eyebrow: "Outgrown Wix?",
    h1: "Wix to WordPress Migration Services",
    seoTitle: "Wix to WordPress Migration Service | ADE",
    seoDescription:
      "Wix to WordPress migration: rebuilt design, moved pages, blog posts and products, redirects for old URLs and training for your team. Plan your move.",
    intro:
      "Wix does not offer a button that exports your whole site. A move to WordPress means rebuilding the design and transferring the content with care. We have done it, and this page explains what to expect.",
    cta: "Plan a Move From Wix",
    secondary: ["What can be exported", "#export"],
    answer: [
      "Can you move a Wix website to WordPress?",
      "Yes, but not automatically. Wix has no complete site export, so the design is rebuilt as a WordPress theme and the content is transferred separately. Blog posts can often be imported, products can be exported as a file and pages are usually moved by hand. Old addresses then need redirects to the new ones. A small site can take a few weeks, depending on content and design.",
    ],
    sections: [
      {
        id: "export",
        h: "What comes out of Wix, and how",
        table: {
          caption: "Moving content from Wix to WordPress",
          head: ["Content", "How it moves", "Watch for"],
          rows: [
            ["Page design", "Rebuilt in WordPress", "A good time to fix what never worked"],
            ["Page text", "Copied into structured fields or blocks", "Hidden mobile-only text"],
            ["Blog posts", "Imported where the feed allows, then checked", "Missing images, dates and authors"],
            ["Images", "Downloaded and resized", "Originals are better than website copies"],
            ["Products", "Exported as a file into [WooCommerce](/services/woocommerce-development)", "Options and variants"],
            ["Bookings and members", "Case by case", "People may need to register again"],
            ["Form entries", "Exported for your records", "Personal data should not be moved without a reason"],
          ],
        },
      },
      {
        h: "A move we completed",
        p: [
          "Armadillo Coffee Roasters had outgrown its Wix site and wanted more control over content and products. We built a custom WordPress theme with a WooCommerce shop and moved the content in a planned order. Read the [Armadillo case study](/case-studies/armadillo-coffee-roasters).",
        ],
      },
      {
        h: "When you should stay on Wix",
        p: [
          "If the site is small, your team is comfortable with it and nothing is blocking the business, moving will cost money without much return. WordPress also needs updates and hosting, which Wix handles for you. Sometimes [improving the Wix site](/services/wix-development) is the better use of the budget.",
        ],
      },
      {
        h: "How the migration works",
        steps: [
          ["List everything", "Pages, posts, products, forms, files and addresses."],
          ["Design and build", "A WordPress theme with editable areas your team understands."],
          ["Move the content", "Imported or copied, then compared with the original."],
          ["Set up redirects", "Each useful Wix address points to its new page."],
          ["Switch the domain", "At a quiet time, with email settings protected."],
          ["Train your team", "A short session and written notes for everyday edits."],
        ],
      },
      {
        h: "Do not cancel Wix too early",
        list: [
          "Check whether your domain was bought through Wix",
          "Check whether business email depends on the Wix account",
          "Download original images and files",
          "Export contacts, orders and form entries you must keep",
          "Wait until the new site has run without problems for a few weeks",
          "Cancel paid apps separately if needed",
        ],
      },
    ],
    faqs: [
      { question: "Will my website look the same?", answer: "It can look very close, or we can improve it. An exact copy is rarely worth it, because the move is a chance to fix mobile layout and unclear pages." },
      { question: "Will I lose my Google rankings?", answer: "Rankings can move for a while after any platform change. Matching content, working redirects and correct settings lower the risk, but no one can guarantee it." },
      { question: "Can I keep my domain name?", answer: "Yes. If it was registered with Wix, it can be pointed to the new hosting or transferred to another registrar." },
      { question: "Is WordPress harder to use than Wix?", answer: "It is different. Editing text and posting articles is easy once it is set up well. Updates and backups need someone to look after them, which can be your host, your team or us." },
    ],
    related: ["wordpress-development", "wix-development", "cms-migration", "website-migration-seo"],
    articles: ["migrate-to-wordpress-from-another-cms", "website-migration-seo-checklist"],
    closing: ["Send us your Wix site", "Tell us what you cannot do there today. We will say whether to move, and what it would involve."],
  },
  {
    slug: "website-speed-optimization",
    group: "Migration and support",
    updated: "2026-12-31",
    name: "Website Speed Optimization",
    card: "Find what makes your website slow and fix it, on WordPress, Shopify or custom code.",
    eyebrow: "Core Web Vitals and page speed",
    h1: "Website Speed Optimization Services",
    seoTitle: "Website Speed Optimization Services | ADE",
    seoDescription:
      "Website speed optimization for WordPress, Shopify, WooCommerce and Next.js: we find the cause, fix it safely and show before and after measurements.",
    intro:
      "A slow website loses people before they read a word. Installing another speed plugin seldom solves it. We measure where the time goes, fix the causes and show you the difference.",
    cta: "Ask for a Speed Review",
    secondary: ["What makes sites slow", "#causes"],
    answer: [
      "How do you make a website load faster?",
      "Start by measuring real pages on a normal phone, then fix the largest cause first. The usual ones are oversized images, too many third-party scripts, heavy themes or page builders, slow hosting and missing caching. Google's Core Web Vitals give useful targets: main content visible within 2.5 seconds, a response to taps within 200 milliseconds and very little movement as the page loads.",
    ],
    sections: [
      {
        id: "causes",
        h: "What usually makes a website slow",
        cards: [
          ["Images and video", "Files far larger than the space they fill, or loaded before anyone scrolls to them."],
          ["Outside scripts", "Chat, ads, heatmaps, pop-ups and old tracking codes."],
          ["Themes and builders", "Pages that load code for features they never use."],
          ["Hosting and database", "A server that takes seconds before sending anything."],
          ["Fonts", "Too many styles, or text that stays hidden while they load."],
          ["App leftovers", "Code from removed Shopify apps or WordPress plugins."],
        ],
      },
      {
        h: "Where to look on each platform",
        table: {
          caption: "Speed problems by website platform",
          head: ["Platform", "Check first", "Common mistake"],
          rows: [
            ["WordPress", "Hosting response, plugins and caching", "Running two caching plugins together"],
            ["WooCommerce", "Cart and checkout, which cannot simply be cached", "Caching pages that show personal data"],
            ["Shopify", "Apps, theme sections and image sizes", "Installing a speed app to fix too many apps"],
            ["Next.js or React", "Browser code size and data requests", "Making every component run in the browser"],
            ["Wix", "Image size, animation and added apps", "Expecting control over the server"],
          ],
        },
      },
      {
        h: "Do not chase a perfect score",
        p: [
          "A test score is a guide, not the goal. The same page can score differently twice in one day. Google also looks at data from real visitors where it has enough, and that matters more than a single lab test.",
          "We care about whether the page appears quickly, whether buttons respond and whether the layout jumps. Speed is also only one part of search visibility. It will not lift a page that does not answer the question.",
        ],
      },
      {
        h: "How we fix a slow website",
        steps: [
          ["Measure", "Test the pages that bring visitors and sales, on phone and desktop."],
          ["Find the cause", "Separate server, image, script and layout problems."],
          ["Fix on a copy", "Work on staging and check that forms, tracking and checkout still function."],
          ["Release and compare", "Repeat the same tests and share both results."],
          ["Keep it quick", "Set simple limits for images and new scripts, so it does not slow down again."],
        ],
      },
      {
        h: "What we need from you",
        list: [
          "The website address and the pages that matter most",
          "Hosting and admin access, shared safely",
          "A list of marketing tools you still use",
          "Someone who can approve removing the others",
          "Any recent change made just before it slowed down",
        ],
      },
    ],
    faqs: [
      { question: "Can you guarantee a score of 100?", answer: "No. Scores change between tests, and essential tools have a cost. We agree useful targets for your main pages and show the measurements before and after." },
      { question: "Will faster pages improve my Google ranking?", answer: "Page experience is one of many signals, so it may help a little, mainly when pages are otherwise similar. The clearer benefit is that fewer visitors leave." },
      { question: "Could speed work break my website?", answer: "It can if done carelessly, for example by delaying a script the checkout needs. We take a backup, work on a copy and test the main journeys." },
      { question: "Do I need new hosting?", answer: "Only if measurement shows the server is the problem. If it is, we recommend a suitable type of hosting and can help you move." },
    ],
    related: ["website-maintenance", "technical-seo", "wordpress-development", "shopify-development"],
    articles: ["why-is-your-wordpress-website-slow", "wordpress-seo-checklist"],
    closing: ["Send us your slowest page", "Tell us the address and what device it feels slow on. We will tell you where we would look first."],
  },
];
