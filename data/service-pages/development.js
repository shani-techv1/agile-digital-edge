export const developmentPages = [
  {
    slug: "web-development",
    group: "Web development",
    updated: "2026-12-30",
    name: "Web Development Services",
    card: "Business websites, web applications, portals and integrations.",
    eyebrow: "Websites, portals and web applications",
    h1: "Custom Web Development Services for Business Websites and Applications",
    seoTitle: "Custom Web Development Services | Agile Digital Edge",
    seoDescription:
      "Custom web development for business websites, portals and applications using Next.js, React, Node.js and WordPress. Project or dedicated team. Get a quote.",
    intro:
      "We design and build websites and web applications around the way your business works. That could be a marketing site that brings in enquiries, a customer portal or an internal tool that replaces a spreadsheet.",
    cta: "Get a Web Development Quote",
    secondary: ["View our work", "/work"],
    answer: [
      "What do custom web development services include?",
      "Custom web development covers planning, interface design, front-end and back-end programming, content management, integrations, testing, launch and support for a website or web application. It differs from a template site because the structure, features and connections are built around your requirements. A good scope also covers accessibility, search visibility, security, hosting and who maintains the result.",
    ],
    sections: [
      {
        h: "What we build",
        cards: [
          ["Business websites", "Service, corporate and campaign sites with editable pages and enquiry tracking."],
          ["Web applications", "Dashboards, booking tools, calculators and workflow systems used through a browser."],
          ["Customer and partner portals", "Secure accounts for orders, documents, requests or shared data."],
          ["Content platforms", "[WordPress](/services/wordpress-development) and headless CMS builds for teams that publish often."],
          ["Integrations", "Connections with CRM, payment, marketing and business systems."],
          ["Rebuilds", "Older sites moved to a maintainable platform, with URLs and content protected."],
        ],
      },
      {
        h: "Which approach fits your project?",
        table: {
          caption: "Web development approaches compared",
          head: ["Approach", "Choose it when", "Think about"],
          rows: [
            ["WordPress", "Editors publish often and need familiar tools", "Plugin upkeep and theme quality"],
            ["[Next.js](/services/nextjs-development)", "Speed, custom design or app-like features matter", "Developer support for structural changes"],
            ["[React](/services/react-development) application", "The product is mostly behind a login", "Hosting, access control and testing"],
            ["Hosted ecommerce", "Selling products is the main purpose", "Platform fees and checkout limits"],
          ],
        },
        after: ["We recommend an approach after learning who will edit the site, what it must connect to and what you can spend on it each year. More detail: [Next.js development](/services/nextjs-development) and [React development](/services/react-development)."],
      },
      {
        h: "An example from our portfolio",
        p: [
          "PharmmaEx is an event website for a pharmaceutical trade exhibition. Visitors can pre-register, companies can apply to exhibit, and both can find the floor plan, brochure, sponsors and past events in one place. It was built with Next.js, React and Node.js. Read the [PharmmaEx case study](/case-studies/pharmmaex).",
        ],
      },
      {
        h: "How we take a website from idea to launch",
        steps: [
          ["Discovery", "Goals, users, content, systems and limits. We write down what the site has to do."],
          ["Scope and structure", "Page types, URLs, features, milestones and what is left out of this version."],
          ["Design", "Wireframes and interface design for mobile and desktop."],
          ["Development", "Work is built in stages you can open and review."],
          ["Testing", "Functions, forms, layouts, accessibility, speed and search basics are checked."],
          ["Launch and support", "Release, live checks and [ongoing maintenance](/services/website-maintenance) if you need it."],
        ],
      },
      {
        h: "What affects price and timing",
        p: ["Two sites with the same number of pages can differ several times over in cost. The main drivers are:"],
        list: [
          "Number of unique templates, not total pages",
          "Custom features and user roles",
          "Integrations and the quality of their APIs",
          "Content writing and migration",
          "Animation and interaction detail",
          "Languages and regional versions",
          "Security, privacy and accessibility requirements",
          "How quickly feedback and approvals arrive",
        ],
        after: ["For smaller sites, our [web packages](/web-packages) list set prices. Larger work is quoted against a written scope."],
      },
    ],
    faqs: [
      { question: "How much does custom web development cost?", answer: "It depends on the templates, features, integrations and content involved. Our web packages show fixed prices for smaller sites. For a custom build we agree the scope first, then quote with milestones and exclusions." },
      { question: "How long does a website take to build?", answer: "A small site can be ready in weeks. A portal or application with integrations takes months. Content and approvals often affect the date more than coding, so we plan them from the start." },
      { question: "Will we be able to edit the website ourselves?", answer: "Yes, if editing is part of the scope. We build the editable areas you need and show your team how to use them. Structural changes may still need a developer." },
      { question: "Can you improve an existing website?", answer: "Yes. We review the code, hosting and platform, then recommend targeted fixes, a staged rebuild or a full replacement, with the reasons for each." },
      { question: "Do you build websites for agencies?", answer: "Yes. We work behind agency brands on projects and as dedicated developers. The agency manages the client and we handle the build." },
    ],
    related: ["nextjs-development", "wordpress-development", "ecommerce-development", "website-maintenance"],
    articles: ["wordpress-website-development-in-2026-a-complete-guide-for-businesses", "nextjs-vs-wordpress-business-websites", "why-is-your-wordpress-website-slow"],
    closing: ["Tell us what the website needs to do", "A short description, any links you like and a target date are enough. We will reply with questions and a suggested approach."],
  },
  {
    slug: "nextjs-development",
    group: "Web development",
    updated: "2026-12-30",
    name: "Next.js Development",
    card: "Fast, search-friendly websites and applications with a custom front end.",
    eyebrow: "Server-rendered React",
    h1: "Next.js Development for Fast, Search-Friendly Websites",
    seoTitle: "Next.js Development Services | Agile Digital Edge",
    seoDescription:
      "Next.js development for marketing sites, headless CMS builds, storefronts and web applications, plus upgrades and performance fixes. Discuss your project.",
    intro:
      "Next.js suits websites that need a custom interface, quick pages and content search engines can read straight away. We build new sites, connect them to a CMS or store and repair projects that have become slow or hard to upgrade.",
    cta: "Discuss a Next.js Project",
    secondary: ["Is Next.js right for you?", "#fit"],
    answer: [
      "What is Next.js development used for?",
      "Next.js is a React framework for building websites and web applications. It can prepare pages in advance, render them on the server for each request or update parts of them in the browser. That makes it useful for marketing sites, headless CMS projects, online storefronts and customer portals where speed, search visibility and custom features are all needed.",
    ],
    sections: [
      {
        id: "fit",
        h: "Is Next.js the right choice?",
        table: {
          caption: "When to choose Next.js",
          head: ["Your situation", "Our view"],
          rows: [
            ["Custom design with high traffic pages", "Good fit. Static pages with timed updates are quick and cheap to serve"],
            ["Marketing site and logged-in product together", "Good fit. Both can share components and hosting"],
            ["One content source for site and app", "Good fit, paired with a headless CMS"],
            ["Small site edited daily by non-developers", "[WordPress](/services/wordpress-development) is usually simpler and cheaper"],
            ["No developer available after launch", "Choose a hosted platform, or arrange support first"],
          ],
        },
      },
      {
        h: "Next.js work we do",
        cards: [
          ["Marketing websites", "Custom pages, animation used with restraint, forms, analytics and metadata."],
          ["Headless CMS builds", "WordPress, Sanity, Contentful or another CMS supplying content through an API."],
          ["Headless storefronts", "Custom shopping experiences on top of an ecommerce platform."],
          ["Web applications", "Accounts, dashboards, roles and connections to your data."],
          ["Upgrades", "Older versions and Pages Router projects moved forward in steps, with tests."],
          ["Performance repair", "Large bundles, unnecessary client components, slow data requests and layout shift."],
        ],
      },
      {
        h: "Rendering decisions that affect results",
        p: [
          "Next.js gives you several ways to deliver a page, and the wrong one costs speed or money. A service page rarely changes, so it can be prepared in advance. Stock levels need fresher data. A dashboard needs a signed-in user. We choose per page and keep browser code to the parts that need interaction.",
          "Search content, links and metadata are included in the first HTML response. That is safer than relying on a crawler to run scripts, and it helps visitors on slow phones.",
        ],
      },
      {
        h: "What a delivery includes",
        list: [
          "TypeScript or JavaScript code in your repository",
          "Reusable components based on your design",
          "Titles, descriptions, canonicals, sitemap and structured data",
          "Image and font handling",
          "Correct 404 and redirect behavior",
          "Forms with server-side validation",
          "Preview setup when a CMS is connected",
          "Deployment notes and environment documentation",
        ],
      },
      {
        h: "Hosting and maintenance",
        p: [
          "Next.js can run on managed platforms or your own Node.js server. Features such as caching and image processing behave differently between them, so hosting is chosen before the build. The framework also releases major versions regularly. Plan a small yearly budget for updates, because skipping several versions turns a routine task into a project.",
        ],
      },
      {
        h: "Bringing in a Next.js team",
        p: [
          "Companies hire us for complete builds. Agencies often send us approved designs, and product teams add [dedicated developers](/services/hire-dedicated-developers) to an existing codebase. For applications without public pages, see [React development](/services/react-development).",
        ],
      },
    ],
    faqs: [
      { question: "Is Next.js good for SEO?", answer: "It gives developers what they need: server-rendered content, metadata control and good speed. It does not write useful content or fix a poor structure, and a badly built Next.js site can still perform poorly." },
      { question: "Can marketing staff edit a Next.js website?", answer: "Yes, when it is connected to a CMS and the editable areas are planned. Without a CMS, content changes need a developer." },
      { question: "Can you move our WordPress site to Next.js?", answer: "Yes. WordPress can stay as the editor while Next.js displays the site, or the content can move to another CMS. Plugins that output front-end features need replacing, so we list them first." },
      { question: "Can you take over an existing Next.js project?", answer: "Yes. We review the version, router, data fetching, tests and hosting, then agree what to fix before adding features." },
      { question: "Is Next.js more expensive than WordPress?", answer: "The first build often is, because less is ready-made. It can be worthwhile when custom design, performance or application features matter. For a simple site, WordPress usually costs less." },
    ],
    related: ["react-development", "web-development", "wordpress-development", "hire-dedicated-developers"],
    articles: ["nextjs-vs-wordpress-business-websites", "wordpress-website-development-in-2026-a-complete-guide-for-businesses"],
    closing: ["Planning a build or stuck with an old one?", "Send the site or repository details, the CMS you use and what needs to change. We will suggest the shortest sensible route."],
  },
  {
    slug: "react-development",
    group: "Web development",
    updated: "2026-12-30",
    name: "React Development",
    card: "Dashboards, portals and interactive product interfaces.",
    eyebrow: "Applications and product interfaces",
    h1: "React Development for Web Applications and Portals",
    seoTitle: "React Development Services | Agile Digital Edge",
    seoDescription:
      "React development for dashboards, customer portals, SaaS products and design systems. Hire a project team or dedicated React developers.",
    intro:
      "When people spend their working day inside your software, small interface problems become expensive. We build React applications that handle real data, permissions and errors, and stay manageable as features are added.",
    cta: "Discuss a React Application",
    secondary: ["Hire React developers", "/services/hire-dedicated-developers"],
    answer: [
      "What does a React development company do?",
      "A React development company builds the interactive part of web applications: dashboards, portals, SaaS products and complex forms. The work includes component design, state and data handling, API integration, access rules, testing and performance. It may also cover the back end and hosting. React is best for interfaces with frequent interaction, while content-led websites are often better served by Next.js or WordPress.",
    ],
    sections: [
      {
        h: "Applications we build with React",
        cards: [
          ["Dashboards", "Tables, charts, filters and exports that remain usable with large datasets."],
          ["Customer portals", "Orders, documents, support requests and account settings."],
          ["SaaS products", "First releases and ongoing features for subscription software."],
          ["Internal tools", "Approval flows, scheduling and data entry that replace shared spreadsheets."],
          ["Component libraries", "Shared buttons, forms and patterns, documented for several teams."],
          ["Interface modernization", "Older jQuery or Angular screens replaced one area at a time."],
        ],
      },
      {
        h: "Details that separate a demo from a product",
        p: ["A screen that works with perfect data is only the beginning. We plan for:"],
        list: [
          "Loading, empty, partial and failed states",
          "Permissions checked on the server as well as in the interface",
          "Long names, missing values and other real data",
          "Keyboard use and screen reader labels",
          "Two people editing the same record",
          "Slow networks and expired sessions",
          "Clear error messages that tell users what to do",
          "Tests for the actions that affect money or records",
        ],
      },
      {
        h: "React, Next.js or something simpler?",
        table: {
          caption: "Choosing between React, Next.js and a server-rendered CMS",
          head: ["Need", "Suggested approach", "Reason"],
          rows: [
            ["Private dashboard", "React application", "Search visibility is not needed and interaction is constant"],
            ["Public site with app features", "[Next.js](/services/nextjs-development)", "Pages arrive as HTML, with React where needed"],
            ["Brochure website", "[WordPress](/services/wordpress-development)", "Editing matters more than interaction"],
            ["Mobile app from the same team", "[React Native](/services/react-native-development)", "Skills and some logic can be shared"],
          ],
        },
      },
      {
        h: "How we work on an existing codebase",
        steps: [
          ["Get it running", "Setup problems are noted, since they slow every new developer."],
          ["Read before rewriting", "We look at structure, dependencies, tests and the areas that change most often."],
          ["Fix one real issue", "A small ticket shows how code moves from branch to release."],
          ["Agree priorities", "Features, risks and technical debt are planned together, with a reason for each."],
        ],
      },
      {
        h: "Back end and integrations",
        p: [
          "We can work with your existing API or build one with Node.js or .NET Core. Agreeing data formats early lets interface and server work proceed side by side. Where an API is unfinished, we use realistic sample data so screens can be tested before it is ready.",
        ],
      },
      {
        h: "Ways to engage",
        p: [
          "Pick a fixed-scope build when the first version is well defined. Choose [dedicated React developers](/services/hire-dedicated-developers) when the product keeps evolving. For a complete product with design, API and hosting, see [product engineering](/services/product-engineering). Cost depends on the number of screens, roles, integrations and the level of testing.",
        ],
      },
    ],
    faqs: [
      { question: "Should we choose React or Angular?", answer: "Both can support large applications. React offers flexibility and a wide hiring market. Angular provides more structure by default. If your team already knows one well, that is usually the strongest reason to stay with it." },
      { question: "Can we hire one React developer?", answer: "Yes. A single dedicated developer works well when you have a technical lead who can review code and set priorities." },
      { question: "Can you improve a slow React application?", answer: "Yes. We measure first, then look at bundle size, repeated rendering, large lists and data requests. Often the API is part of the problem." },
      { question: "Is React suitable for a public website?", answer: "It can be, through a framework such as Next.js that sends complete HTML. A browser-only React app is a weaker choice for pages that need to be found in search." },
      { question: "Will the code belong to us?", answer: "Ownership is set out in the agreement. We recommend working in your own repository from day one so you always hold the code." },
    ],
    related: ["nextjs-development", "hire-dedicated-developers", "react-native-development", "product-engineering"],
    articles: ["nextjs-vs-wordpress-business-websites"],
    closing: ["Show us the workflow you want to improve", "Screenshots, a rough sketch or a current ticket will do. We will ask about users and data before suggesting a build."],
  },
  {
    slug: "wordpress-development",
    group: "Web development",
    updated: "2026-12-30",
    name: "WordPress Development",
    card: "Editable WordPress sites, custom themes, plugins and repairs.",
    eyebrow: "Themes, plugins and repairs",
    h1: "WordPress Development for Sites Your Team Can Manage",
    seoTitle: "WordPress Development Services | Agile Digital Edge",
    seoDescription:
      "WordPress development for business websites: custom themes, block editing, plugins, speed fixes and migrations, built so your team can manage content.",
    intro:
      "WordPress works well when it is set up with care and becomes a burden when it is not. We build sites with a clear editing experience and as few plugins as the job allows, and we repair the ones that have grown out of control.",
    cta: "Discuss a WordPress Project",
    secondary: ["Fix an existing site", "#repair"],
    answer: [
      "What is included in WordPress development services?",
      "WordPress development includes planning content types, designing and building a theme, setting up editable blocks, writing or configuring plugins, connecting forms and other systems, and testing speed, security and search basics. It can also mean repairing or migrating an existing site. The best result is one your editors can use confidently without breaking the layout.",
    ],
    sections: [
      {
        h: "Three ways to build a WordPress site",
        table: {
          caption: "WordPress build options compared",
          head: ["Option", "Advantages", "Drawbacks", "Suits"],
          rows: [
            ["Ready-made theme", "Quick and low cost", "Extra features you never use, limited layout", "Simple sites and tight budgets"],
            ["Page builder", "Visual editing, many layouts", "Heavier pages, tied to the builder", "Marketing teams that change layouts often"],
            ["Custom block theme", "Lean, consistent and native to WordPress", "Higher initial cost", "Growing sites with brand standards"],
          ],
        },
        after: ["We work with all three. What we avoid is stacking them, for example a commercial theme with a builder and forty plugins."],
      },
      {
        h: "What we develop",
        cards: [
          ["Custom themes", "Designs built with reusable blocks and sensible limits on what editors can change."],
          ["Structured content", "Post types and fields for services, people, locations, events or case studies."],
          ["Custom plugins", "Features that belong to your business, separate from the theme so a redesign does not remove them."],
          ["Integrations", "CRM, email, booking, payment and membership connections."],
          ["Headless WordPress", "WordPress for editing, with a [Next.js front end](/services/nextjs-development)."],
          ["Migration", "Moves from [custom and legacy CMS platforms](/services/custom-cms-to-wordpress-migration)."],
        ],
      },
      {
        id: "repair",
        h: "Repairing an existing WordPress site",
        p: ["Tell us the symptom. These are the usual starting points:"],
        cards: [
          ["Slow pages", "Uncached pages, large images, builder output, database bloat and scripts loaded where they are not needed."],
          ["Errors after an update", "Plugin conflicts, old PHP versions and edits made directly in a parent theme."],
          ["Editors are afraid to touch it", "Fixed layouts, hidden settings and no staging site."],
          ["Forms do not arrive", "Email authentication, spam rules and missing delivery logs."],
        ],
      },
      {
        h: "Security and upkeep",
        p: [
          "Most WordPress risk comes from outdated plugins, weak passwords and old accounts. We remove what is not needed, limit administrator access, keep custom code separate and set up backups that can be restored. After launch, someone has to apply updates. That can be your team or our [maintenance service](/services/website-maintenance).",
        ],
      },
      {
        h: "SEO basics included in a build",
        list: [
          "Clean permalinks and redirects from old URLs",
          "Editable titles, descriptions and social images",
          "One logical heading structure per template",
          "Image sizes that suit the layout",
          "Category and archive pages reviewed for value",
          "XML sitemap and correct indexing settings",
        ],
        after: ["Monthly keyword, content and link work is separate. See [SEO services](/services/seo)."],
      },
    ],
    faqs: [
      { question: "Is WordPress still a good choice for a business website?", answer: "Yes, for sites that publish content and need easy editing. It is less suitable for complex applications, and for owners who want no maintenance at all." },
      { question: "Can you work on a site built by another developer?", answer: "Yes. We review the theme, plugins, hosting and backups first, then explain what can be repaired and what is better replaced." },
      { question: "How many plugins are too many?", answer: "Quality matters more than the number. One poorly written plugin can do more harm than twenty good ones. Each should have a clear purpose, active support and an owner." },
      { question: "Do you build Elementor websites?", answer: "Yes, when it suits the team that will edit the site. We will also explain the effect on page weight and future changes." },
      { question: "Can WordPress handle several languages?", answer: "Yes, through a multilingual plugin or a multisite setup. The right one depends on how separate your regional teams and content are." },
    ],
    related: ["custom-cms-to-wordpress-migration", "website-maintenance", "woocommerce-development", "white-label-wordpress-development"],
    articles: ["wordpress-website-development-in-2026-a-complete-guide-for-businesses", "why-is-your-wordpress-website-slow", "wordpress-seo-checklist", "how-to-optimize-a-wordpress-website-for-seo-and-ai-search-in-2026"],
    closing: ["Start with the site you have, or the one you need", "Send a link or a short brief. If a repair will do, we will not suggest a rebuild."],
  },
];
