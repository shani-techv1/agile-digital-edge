export const storeGrowthPages = [
  {
    slug: "shopify-plus-development",
    group: "Ecommerce",
    updated: "2026-12-31",
    name: "Shopify Plus Development",
    card: "Checkout, trade pricing, extra stores and system connections for larger merchants.",
    eyebrow: "For growing and high-volume stores",
    h1: "Shopify Plus Development for Growing Merchants",
    seoTitle: "Shopify Plus Development Services | Agile Digital Edge",
    seoDescription:
      "Shopify Plus development: checkout extensions, Shopify Functions, B2B pricing, expansion stores and ERP connections, with advice on whether you need Plus.",
    intro:
      "Shopify Plus costs a lot more than a standard plan, so it should solve a problem you really have. We help you decide, then build the checkout, pricing and integrations that justify the upgrade.",
    cta: "Discuss Shopify Plus",
    secondary: ["Do you need Plus?", "#need"],
    answer: [
      "What is Shopify Plus development?",
      "Shopify Plus development is the custom work that larger merchants need on Shopify's enterprise plan. It includes checkout extensions, discount and shipping rules built with Shopify Functions, wholesale pricing, additional regional stores, and connections with ERP, warehouse and CRM systems. The aim is to automate how the business sells, not only to change how the store looks.",
    ],
    sections: [
      {
        id: "need",
        h: "Do you really need Shopify Plus?",
        table: {
          caption: "Signs that Shopify Plus is worth considering",
          head: ["Your need", "What to consider"],
          rows: [
            ["Change the information, shipping or payment steps of checkout", "A strong reason for Plus"],
            ["Separate stores for regions or brands", "Plus includes additional stores. Compare the total cost with separate plans"],
            ["Trade customers with their own prices and terms", "Check which B2B features your current plan includes first"],
            ["A faster or better-looking theme", "You do not need Plus. Improve the theme"],
            ["More sales", "A plan upgrade will not do this by itself"],
          ],
        },
        after: ["Shopify changes what each plan includes, so we check the current list before recommending an upgrade."],
      },
      {
        h: "What we build for Plus stores",
        cards: [
          ["Checkout extensions", "Delivery messages, extra fields, gift options and trust information in supported places."],
          ["Shopify Functions", "Discount, shipping and payment rules that standard settings cannot express."],
          ["Trade selling", "Company accounts, price lists, payment terms and quick reordering."],
          ["Expansion stores", "Regional stores that share a theme but keep local prices, content and tax settings."],
          ["Automation", "Shopify Flow for tagging, fraud review, stock alerts and customer messages."],
          ["System connections", "Orders, stock and customers kept in step with your ERP or warehouse."],
        ],
      },
      {
        h: "Connecting Shopify Plus with an ERP",
        p: [
          "This is where large projects go wrong. Before writing code, we agree which system is the master for stock, prices, products and customers. Then we decide what happens when one of them is offline or rejects a record.",
          "Every connection gets a log, automatic retries and an alert to a real person. Without those, a failed order can sit unnoticed for days.",
        ],
      },
      {
        h: "Preparing for busy sales periods",
        list: [
          "Freeze design changes before the sale starts",
          "Test discount combinations, including the ones you do not expect",
          "Check stock updates under a high number of orders",
          "Remove apps that slow the product and cart pages",
          "Agree who is on call and who can approve an urgent change",
          "Keep a tested previous theme ready to publish",
        ],
      },
      {
        h: "Moving from a standard plan to Plus",
        steps: [
          ["Review", "Apps, theme, custom code and monthly costs, to find what Plus could replace."],
          ["Plan", "A short list of changes in order of business value."],
          ["Build and test", "Extensions and rules are tested on a separate store."],
          ["Release in parts", "Checkout changes go first, then trade, regions and automation."],
        ],
      },
    ],
    faqs: [
      { question: "How much does Shopify Plus cost?", answer: "Shopify sets the price, and it can change with your sales volume and contract length. Ask Shopify for a current quote. Our development work is estimated separately." },
      { question: "Can we keep our current theme?", answer: "Usually. Moving to Plus does not require a new theme. We check it for old checkout code and app conflicts." },
      { question: "Are you an official Shopify Plus partner?", answer: "We are an independent development company and do not claim an official Shopify Plus partner status. We are happy to show you Shopify stores we have worked on." },
      { question: "Can Plus stop bots and fake orders?", answer: "It offers more tools, but settings and monitoring still matter. We worked on bot protection for CompressionZ, which you can read about in our case studies." },
    ],
    related: ["shopify-development", "shopify-app", "headless-commerce-development", "ecommerce-seo"],
    articles: ["shopify-vs-shopify-plus-which-is-better-for-quantity-based-discounts", "when-shopify-store-needs-custom-app"],
    closing: ["Not sure if you need Plus?", "Tell us what your current plan stops you doing. If a cheaper fix exists, we will say so."],
  },
  {
    slug: "headless-commerce-development",
    group: "Ecommerce",
    updated: "2026-12-31",
    name: "Headless Commerce Development",
    card: "Custom storefronts in Next.js connected to Shopify, BigCommerce or WooCommerce.",
    eyebrow: "Custom storefronts",
    h1: "Headless Commerce Development With Next.js",
    seoTitle: "Headless Commerce Development | Agile Digital Edge",
    seoDescription:
      "Headless commerce development with Next.js on Shopify, BigCommerce or WooCommerce: when it is worth it, what it costs to run and how we build it safely.",
    intro:
      "Headless commerce separates what shoppers see from the system that handles products and orders. It gives you complete control over the storefront, and more to look after. We help you decide whether that trade is worth it.",
    cta: "Discuss a Headless Store",
    secondary: ["Is it worth it?", "#worth"],
    answer: [
      "What is headless commerce?",
      "Headless commerce is an online store where the front end is built separately from the ecommerce platform. The platform still manages products, stock, checkout and orders, while a custom website reads that data through an API. It allows unusual designs, shared content across channels and fine control over speed. It also needs developers for changes that a normal theme would handle.",
    ],
    sections: [
      {
        id: "worth",
        h: "Is headless worth it for your store?",
        table: {
          caption: "When headless commerce makes sense",
          head: ["Your situation", "Our view"],
          rows: [
            ["Rich editorial content and products combined", "Worth considering"],
            ["One catalog for a website, an app and in-store screens", "Worth considering"],
            ["The product builder or journey does not fit a theme", "Worth considering. Compare a [custom app](/services/shopify-app) first"],
            ["The store is slow", "Fix the theme first. It is cheaper and often enough"],
            ["No developer or support plan after launch", "Stay with a theme"],
          ],
        },
      },
      {
        h: "The parts of a headless store",
        cards: [
          ["Storefront", "A [Next.js](/services/nextjs-development) website that shoppers use."],
          ["Commerce platform", "Shopify, BigCommerce or WooCommerce for products, prices and orders."],
          ["Content system", "WordPress, Sanity or Contentful for stories, guides and landing pages."],
          ["Search", "Product search and filters that suit the size of your catalog."],
          ["Checkout", "Usually the platform's own secure checkout, so card details never touch your website."],
          ["Hosting and monitoring", "Fast delivery, error alerts and a way to roll back."],
        ],
      },
      {
        h: "What you gain and what you give up",
        p: [
          "You gain design freedom, control over page speed and the option to change platform later without redesigning everything. You give up one-click apps. Many store apps add code to a theme, so reviews, wish lists or loyalty features may need a separate connection.",
          "Your marketing team also loses the theme editor unless we build an equivalent. We ask how they work today, because a beautiful store nobody can edit soon becomes a problem.",
        ],
      },
      {
        h: "How we build a headless store",
        steps: [
          ["Check the case", "List what a theme cannot do and what each app is responsible for."],
          ["Prove the risky part", "Build one product page, cart and checkout journey first."],
          ["Complete the storefront", "Collections, search, content, accounts and campaigns."],
          ["Protect search traffic", "Keep URLs, structured data and redirects. See [ecommerce SEO](/services/ecommerce-seo)."],
          ["Launch in stages", "Send part of the traffic first where possible, and watch orders closely."],
        ],
      },
      {
        h: "Running costs to plan for",
        list: [
          "The commerce platform's monthly plan",
          "Hosting for the storefront",
          "A content system, if you use a paid one",
          "Search and review services",
          "Developer time for changes and upgrades",
          "Monitoring and error reporting",
        ],
      },
    ],
    faqs: [
      { question: "Is a headless store always faster?", answer: "No. It can be very quick, but heavy scripts and slow data requests will spoil it. A well-made theme can beat a careless headless build." },
      { question: "Can we keep Shopify and go headless?", answer: "Yes. Shopify offers a Storefront API for this. Your staff keep the same admin area for products and orders." },
      { question: "Will headless hurt our SEO?", answer: "Not if pages are rendered on the server and URLs, titles and redirects are carried over. We compare the old and new sites before launch." },
      { question: "Can we start with part of the site?", answer: "Yes. Some stores begin with landing pages or a product builder and leave the rest on the theme. It is a good way to test the idea." },
    ],
    related: ["nextjs-development", "shopify-plus-development", "bigcommerce-development", "website-speed-optimization"],
    articles: ["shopify-vs-woocommerce", "nextjs-vs-wordpress-business-websites"],
    closing: ["Tell us what your theme cannot do", "Share the store address and the change you have in mind. We will tell you whether headless is the right size of solution."],
  },
  {
    slug: "ecommerce-migration",
    group: "Ecommerce",
    updated: "2026-12-31",
    name: "Ecommerce Migration",
    card: "Move products, customers, orders and search traffic to a new store platform.",
    eyebrow: "Changing store platform",
    h1: "Ecommerce Migration Without Losing Orders or Traffic",
    seoTitle: "Ecommerce Migration Services | Agile Digital Edge",
    seoDescription:
      "Ecommerce migration to Shopify, WooCommerce or BigCommerce: products, customers, orders, redirects and a launch plan that keeps your store selling.",
    intro:
      "Changing store platform touches everything: products, customers, payments, tax, email and search traffic. We plan the move around your sales calendar and rehearse it before the real day.",
    cta: "Plan a Store Migration",
    secondary: ["What moves and what does not", "#data"],
    answer: [
      "What is involved in an ecommerce migration?",
      "An ecommerce migration moves a store's products, categories, customers, order history, content and settings to a new platform. It also covers a new theme, payment and shipping setup, redirects from old URLs, tracking and testing. Customer passwords usually cannot be moved, so shoppers are invited to set a new one. A trial run and a planned switch-over reduce the risk of lost orders.",
    ],
    sections: [
      {
        h: "Good and bad reasons to move",
        cards: [
          ["Good reasons", "Rising upkeep costs, an unsupported version, limits that block sales, or staff who cannot manage the store alone."],
          ["Weak reasons", "A dated design, one missing feature, or a competitor's platform. These can often be fixed where you are."],
        ],
        after: ["We ask why you want to move before discussing where. Sometimes the honest advice is to stay."],
      },
      {
        id: "data",
        h: "What moves and what does not",
        table: {
          caption: "Store data in an ecommerce migration",
          head: ["Data", "Usually moves?", "What to know"],
          rows: [
            ["Products and variants", "Yes", "Options and custom fields need mapping, not only copying"],
            ["Images", "Yes", "Names, order and alternative text should be checked"],
            ["Customers", "Yes", "Marketing consent has to come with them"],
            ["Passwords", "Rarely", "Plan a friendly account invitation email"],
            ["Order history", "Often", "Some stores keep it in an archive instead"],
            ["Reviews", "Depends", "Based on the review app and its export"],
            ["Saved cards and subscriptions", "Special case", "Needs the payment provider's help"],
          ],
        },
      },
      {
        h: "How we run the move",
        steps: [
          ["Audit", "Count the data, list the apps and record how the store performs today."],
          ["Map", "Match old fields, categories and URLs to the new platform."],
          ["Build", "Set up the theme, payments, shipping, tax and email."],
          ["Rehearse", "Run a full trial import and place real test orders."],
          ["Switch", "Move the latest orders and customers, then change the domain at a quiet time."],
          ["Watch", "Check orders, errors and search data every day at first."],
        ],
      },
      {
        h: "Protecting your search traffic",
        p: [
          "Platforms use different URL patterns, so most product addresses change. Each important old page needs a redirect to its closest new page, not to the homepage. We keep a record of pages that bring visits or have links, and test every one after launch. Our [website migration SEO](/services/website-migration-seo) page covers this in detail.",
        ],
      },
      {
        h: "Questions to settle before you start",
        list: [
          "Which months are too busy to risk a change?",
          "Which apps are essential and which are habit?",
          "Who will clean up old or duplicate products?",
          "How far back do you need order history?",
          "Which systems read orders or stock from the store?",
          "Who answers customers if something goes wrong on the day?",
        ],
      },
    ],
    faqs: [
      { question: "Will the store be offline during the move?", answer: "The new store is built while the old one keeps selling. There is a short switch-over period, and we agree in advance how orders are handled during it." },
      { question: "Which platform should we move to?", answer: "It depends on your catalog, staff, integrations and yearly budget. We work with Shopify, WooCommerce and BigCommerce and can compare them for your store." },
      { question: "Will we lose Google rankings?", answer: "Some movement is normal after a change of platform. Careful redirects, matching content and quick fixes reduce the risk, but nobody can promise there will be no change." },
      { question: "How long does an ecommerce migration take?", answer: "A small, tidy catalog can move in weeks. Large catalogs, custom pricing and connected systems take months. The trial import gives a much clearer answer than a guess." },
    ],
    related: ["ecommerce-development", "shopify-development", "website-migration-seo", "woocommerce-development"],
    articles: ["shopify-vs-woocommerce", "website-migration-seo-checklist"],
    closing: ["Tell us where you are and why you want to move", "Share your store address, product count and busiest months. We will suggest a safe order of work."],
  },
];
