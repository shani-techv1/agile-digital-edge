export const webStackPages = [
  {
    slug: "angular-development",
    group: "Web development",
    updated: "2026-12-31",
    name: "Angular Development",
    card: "Business applications, dashboards and upgrades built with Angular and TypeScript.",
    eyebrow: "Structured front ends for larger applications",
    h1: "Angular Development for Business Applications",
    seoTitle: "Angular Development Services | Agile Digital Edge",
    seoDescription:
      "Angular development for dashboards, portals and internal systems, plus AngularJS migration and version upgrades. Hire a developer or send us a project.",
    intro:
      "Angular suits large applications that several developers will maintain for years. We build new Angular front ends, add features to existing ones and move older versions forward without stopping your business.",
    cta: "Discuss an Angular Project",
    secondary: ["Angular or React?", "#compare"],
    answer: [
      "What is Angular used for?",
      "Angular is a TypeScript framework from Google for building web applications. It includes routing, forms, HTTP requests, dependency injection and testing tools as one package. That makes it a common choice for admin systems, customer portals, booking tools and dashboards with many screens, complex forms and several developers. It is usually more than a simple marketing website needs.",
    ],
    sections: [
      {
        h: "Angular work we do",
        cards: [
          ["Dashboards and admin panels", "Tables, filters, charts and exports that stay usable with large amounts of data."],
          ["Customer and partner portals", "Accounts, roles, documents and requests behind a secure login."],
          ["Complex forms", "Multi-step forms with rules, saved drafts and clear error messages."],
          ["API connections", "Angular front ends connected to [.NET](/services/dotnet-development), [Node.js](/services/product-engineering), Laravel or an existing back end."],
          ["Version upgrades", "Older Angular releases moved forward one major version at a time."],
          ["AngularJS replacement", "Screens rebuilt in stages while the current system stays in use."],
        ],
      },
      {
        id: "compare",
        h: "Angular or React?",
        table: {
          caption: "Angular and React compared",
          head: ["", "Angular", "React"],
          rows: [
            ["What you get", "A complete framework with agreed patterns", "A library, with other parts chosen by the team"],
            ["Language", "TypeScript throughout", "JavaScript or TypeScript"],
            ["Best for", "Large internal systems and long-lived products", "Varied interfaces, and sites paired with [Next.js](/services/nextjs-development)"],
            ["Learning curve", "Steeper at first, consistent later", "Quicker start, more decisions to make"],
            ["Search-focused websites", "Possible with server rendering", "Usually simpler with Next.js"],
          ],
        },
        after: ["If your team already knows one of them well, that is normally the right answer. Changing framework seldom fixes a product problem."],
      },
      {
        h: "Still running AngularJS?",
        p: [
          "AngularJS, the original 1.x version, stopped receiving official support at the end of 2021. It shares a name with modern Angular, but the code is not compatible, so there is no simple upgrade button.",
          "We list the screens, find the ones people use most and replace them one at a time. Old and new can run side by side during the move, so staff are not forced onto a new system overnight.",
        ],
      },
      {
        h: "How we keep an Angular project maintainable",
        list: [
          "Feature folders and lazy-loaded routes, so the first load stays small",
          "Shared components for buttons, tables and form fields",
          "Strict TypeScript settings and automatic code checks",
          "Tests around rules, permissions and calculations",
          "One clear approach to state, not three",
          "Keyboard and screen reader checks on forms and dialogs",
          "Regular upgrades, because each major version has a limited support period",
          "Short notes that explain why, not only how",
        ],
      },
      {
        h: "What affects the cost",
        p: [
          "The number of different screens matters less than the rules behind them. Permissions, approval steps, offline use, live updates and weak APIs add the most time. For upgrades, the version gap and the number of third-party packages decide the effort. We review the code before giving a figure.",
        ],
      },
    ],
    faqs: [
      { question: "Is Angular still a good choice?", answer: "Yes, for the right project. It is actively developed, has regular releases and suits large business applications. For a small website it is usually too heavy." },
      { question: "Can you upgrade our old Angular version?", answer: "Yes. We move one major version at a time, update packages, run tests and check the main screens at each stage. Very old projects may be quicker to rebuild in parts." },
      { question: "Can we hire an Angular developer by the month?", answer: "Yes. A dedicated developer can join your team, use your tools and work on your backlog. You interview them before the engagement begins." },
      { question: "Can Angular pages appear in Google?", answer: "Yes, particularly with server rendering or prerendering. If search traffic is the main purpose of the site, we would compare it with Next.js or WordPress first." },
    ],
    related: ["react-development", "dotnet-development", "web-development", "hire-dedicated-developers"],
    articles: ["take-over-existing-software-project", "dedicated-team-vs-project-based-outsourcing"],
    closing: ["Tell us about your Angular application", "Share the version, what the system does and what needs to change. We will suggest a first step."],
  },
  {
    slug: "dotnet-development",
    group: "Web development",
    updated: "2026-12-31",
    name: ".NET Development",
    card: "APIs, portals and business systems with C#, ASP.NET Core and SQL Server.",
    eyebrow: "C#, ASP.NET Core and Azure",
    h1: ".NET Development for Business Systems and APIs",
    seoTitle: ".NET Development Services | Agile Digital Edge",
    seoDescription:
      ".NET development for web applications, APIs and internal systems with C#, ASP.NET Core and SQL Server, plus .NET Framework upgrades. Discuss your system.",
    intro:
      "Many companies run on .NET systems that nobody wants to touch. We build new applications in ASP.NET Core, connect them to the tools you use and modernize older .NET Framework software in careful stages.",
    cta: "Discuss a .NET Project",
    secondary: ["Upgrade an older system", "#upgrade"],
    answer: [
      "What is .NET development used for?",
      ".NET is a free, open-source platform from Microsoft for building web applications, APIs, background services and desktop software, usually in C#. ASP.NET Core is its web framework and runs on Windows, Linux and cloud hosting. Businesses choose it for order systems, customer portals, finance tools and integrations where strong typing, security and long-term support matter.",
    ],
    sections: [
      {
        h: "What we build with .NET",
        cards: [
          ["Web applications", "Portals and internal tools with roles, approvals, reports and audit history."],
          ["APIs", "Documented services that supply websites, mobile apps and partner systems."],
          ["Integrations", "Connections between accounting, CRM, stock and ecommerce platforms."],
          ["Background jobs", "Imports, scheduled reports, notifications and data clean-up."],
          ["Database work", "SQL Server and PostgreSQL design, slow query repair and safer migrations."],
          ["Modern front ends", "A [React](/services/react-development) or [Angular](/services/angular-development) interface on top of an existing .NET system."],
        ],
      },
      {
        id: "upgrade",
        h: "Moving from .NET Framework to modern .NET",
        p: [
          "The older .NET Framework runs only on Windows and no longer receives new features. It is still supported as part of Windows, so there is rarely a reason to panic. The usual reasons to move are hosting cost, speed, hiring and packages that have stopped supporting it.",
        ],
        steps: [
          ["Take stock", "List projects, packages, Windows-only features, Web Forms pages and connected systems."],
          ["Protect behavior", "Add tests around the calculations and rules the business relies on."],
          ["Move the shared code", "Libraries with no user interface come first, because they carry the least risk."],
          ["Replace screens gradually", "New pages run beside the old ones until each area is ready to switch."],
        ],
      },
      {
        h: "Should you upgrade, wrap or rebuild?",
        table: {
          caption: "Options for an older .NET system",
          head: ["Option", "Choose it when", "Watch out for"],
          rows: [
            ["Upgrade in place", "The code is tidy and the packages have modern versions", "Hidden Windows-only features"],
            ["Wrap with an API", "The rules work well but the interface is dated", "Keeping two systems running for a while"],
            ["Rebuild in stages", "Web Forms, no tests, or rules that no longer match the business", "Copying old habits nobody needs"],
            ["Leave it alone", "It is stable, isolated and due to be retired", "Knowledge held by one person"],
          ],
        },
      },
      {
        h: "Security and reliability",
        list: [
          "Sign-in through an established identity service, not home-made password code",
          "Permission checks on the server for every request",
          "Secrets kept outside the source code",
          "Logging that helps find faults without storing private data",
          "Database changes that are scripted and can be reversed",
          "Automatic builds and tests before each release",
        ],
      },
      {
        h: "Which .NET version should you use?",
        p: [
          "A new major version arrives every November. Even-numbered versions have long-term support for three years, so they suit most business systems. We normally start on the current long-term version and plan the next upgrade before support ends.",
        ],
      },
    ],
    faqs: [
      { question: "Can you take over a .NET system built by someone else?", answer: "Yes. We review the source code, database, hosting and access first. You receive a list of risks and a suggested order of work before we change anything." },
      { question: "Do .NET applications need Windows hosting?", answer: "Modern .NET does not. It runs on Linux, in containers and on the main cloud platforms. The older .NET Framework still needs Windows." },
      { question: "Is .NET better than Node.js or Laravel?", answer: "Each can run a serious business system. .NET is strong for complex rules, large teams and Microsoft environments. Your current systems and your team's skills should decide." },
      { question: "Can you connect .NET to our CRM or ERP?", answer: "Usually yes, if the system offers an API or a safe way to exchange data. We check its limits, its costs and the quality of the data before estimating." },
    ],
    related: ["angular-development", "cloud-solutions", "product-engineering", "react-development"],
    articles: ["take-over-existing-software-project", "choose-software-development-company-india"],
    closing: ["Tell us what the system does", "Describe the application, its age and what is holding you back. You do not need to know the version to start."],
  },
  {
    slug: "php-laravel-development",
    group: "Web development",
    updated: "2026-12-31",
    name: "PHP and Laravel Development",
    card: "Web applications, portals and APIs in Laravel, and repairs for older PHP sites.",
    eyebrow: "Laravel applications and PHP support",
    h1: "PHP and Laravel Development for Web Applications",
    seoTitle: "PHP & Laravel Development Services | Agile Digital Edge",
    seoDescription:
      "Laravel and PHP development for portals, booking systems, SaaS products and APIs, plus upgrades and fixes for older PHP websites. Tell us what you need.",
    intro:
      "Laravel is a quick, sensible way to build a custom web application. We use it for portals, booking systems and internal tools, and we also repair older PHP sites that have stopped working after a server update.",
    cta: "Discuss a PHP Project",
    secondary: ["Fix an older PHP site", "#older"],
    answer: [
      "What is Laravel used for?",
      "Laravel is an open-source PHP framework for building web applications and APIs. It supplies sign-in, database access, queues, email, file storage and testing in a consistent structure, so developers spend their time on your features. It is commonly used for customer portals, booking platforms, marketplaces, subscription products and internal business tools.",
    ],
    sections: [
      {
        h: "What we build with Laravel",
        cards: [
          ["Customer portals", "Accounts, orders, documents and support requests in one place."],
          ["Booking and scheduling", "Availability, reminders, payments and staff calendars."],
          ["Subscription products", "Plans, billing, teams and usage limits for a SaaS idea."],
          ["Internal tools", "Systems that replace shared spreadsheets and email approvals."],
          ["APIs", "A back end for a [mobile app](/services/mobile-app-development) or a JavaScript front end."],
          ["Admin panels", "Clear screens for staff to manage records without a developer."],
        ],
      },
      {
        h: "Laravel, WordPress or a ready-made tool?",
        table: {
          caption: "Choosing between Laravel, WordPress and hosted software",
          head: ["You need", "Best starting point"],
          rows: [
            ["A marketing site your team edits every week", "[WordPress](/services/wordpress-development)"],
            ["A standard online shop", "[Shopify](/services/shopify-development) or [WooCommerce](/services/woocommerce-development)"],
            ["Accounts, rules and data unique to your business", "Laravel"],
            ["A common process such as invoicing or help desk", "Existing software, connected by an API"],
            ["A marketing site with a customer portal", "WordPress for the site, Laravel for the portal"],
          ],
        },
      },
      {
        id: "older",
        h: "Help for older PHP websites",
        p: [
          "Older PHP sites often fail when the hosting company moves to a new PHP version. You may see a blank page, warning messages or a contact form that no longer sends. The site is usually repairable.",
          "We copy it to a test server, run it on a supported PHP version and fix the errors there. If the code is unsafe or impossible to maintain, we explain which parts are worth rebuilding and which can stay.",
        ],
      },
      {
        h: "What we check before we take over PHP code",
        list: [
          "PHP and framework versions, and when their security support ends",
          "Packages that nobody maintains",
          "Database queries that accept unsafe input",
          "How passwords and uploaded files are stored",
          "Whether live code matches the repository",
          "Backups, and whether they can be restored",
          "Scheduled tasks and email delivery",
          "Who owns the hosting and domain accounts",
        ],
      },
      {
        h: "Planning for upgrades",
        p: [
          "Laravel releases a major version about once a year, and each version receives security fixes for two years. Regular small upgrades cost far less than one large rescue every five years. We include them in [website maintenance](/services/website-maintenance) so they do not get forgotten.",
        ],
      },
    ],
    faqs: [
      { question: "Is PHP outdated?", answer: "No. PHP is still developed, and it runs WordPress and a large share of the web. Old PHP versions are the problem, because they no longer receive security fixes." },
      { question: "Can you upgrade our Laravel application?", answer: "Yes. We move through the versions in order, update packages and test the main journeys. The effort depends on the version gap and on custom packages." },
      { question: "Do you work with CodeIgniter or plain PHP?", answer: "Send us the details. We review the code first, then tell you whether we would maintain it, move it to Laravel in stages or replace it." },
      { question: "Can Laravel connect to our existing database?", answer: "Often, yes. We check its structure and who else uses it. Sometimes a controlled import is safer than sharing the same database." },
    ],
    related: ["web-development", "wordpress-development", "product-engineering", "website-maintenance"],
    articles: ["take-over-existing-software-project", "cost-to-complete-unfinished-application"],
    closing: ["Tell us what you want to build or fix", "A short description and the website address are enough. Please do not send passwords in the first message."],
  },
  {
    slug: "wix-development",
    group: "Web development",
    updated: "2026-12-31",
    name: "Wix Development",
    card: "Wix and Wix Studio sites designed, extended and fixed for small businesses.",
    eyebrow: "Wix Editor, Wix Studio and Velo",
    h1: "Wix Development and Website Help for Small Businesses",
    seoTitle: "Wix Development Services & Help | Agile Digital Edge",
    seoDescription:
      "Wix website design, Wix Studio builds, Velo custom features, SEO setup and fixes for sites that look wrong on mobile. Get help with your Wix website.",
    intro:
      "Wix lets you run a website without looking after hosting or updates. We design new Wix sites, tidy up ones you started yourself and add the features the editor cannot do alone.",
    cta: "Get Help With Wix",
    secondary: ["Is Wix right for you?", "#fit"],
    answer: [
      "What does a Wix developer do?",
      "A Wix developer designs and builds websites in the Wix Editor or Wix Studio, sets up bookings, forms and online stores, improves mobile layouts and search settings, and writes custom code with Velo when built-in tools are not enough. They can also connect Wix to outside services and repair sites that owners started themselves.",
    ],
    sections: [
      {
        h: "How we help with Wix",
        cards: [
          ["New websites", "A clear structure, your brand and pages you can edit without fear of breaking them."],
          ["Finishing your site", "You built most of it. We fix the parts that never looked right."],
          ["Mobile layout", "Overlapping text, tiny buttons and wide gaps corrected on phones."],
          ["Bookings and shops", "Services, products, payments, delivery and email messages set up and tested."],
          ["Velo features", "Custom calculators, member areas, dynamic pages and outside connections."],
          ["Search setup", "Page titles, headings, redirects, image text and Google Search Console."],
        ],
      },
      {
        id: "fit",
        h: "When Wix fits, and when it does not",
        table: {
          caption: "When to choose Wix",
          head: ["Your situation", "Our view"],
          rows: [
            ["Small service business that edits its own pages", "Good fit"],
            ["Simple bookings, events or a modest shop", "Good fit"],
            ["Hundreds of articles and several editors", "[WordPress](/services/wordpress-development) is usually better"],
            ["Large catalog or complex shipping rules", "Compare [Shopify](/services/shopify-development) first"],
            ["You want to host the site yourself", "Wix will not suit you, because a site cannot be moved to other hosting"],
          ],
        },
        after: ["If you have already outgrown it, read about [moving from Wix to WordPress](/services/wix-to-wordpress-migration)."],
      },
      {
        h: "Wix Editor or Wix Studio?",
        p: [
          "The standard editor is simple to learn and fine for most small sites. Wix Studio gives designers finer control over how a page adapts to each screen, and it suits larger or more custom designs. We pick based on who will edit the site after we finish, not on which has more features.",
        ],
      },
      {
        h: "Checks we make before a Wix site goes live",
        list: [
          "Every page viewed on a real phone",
          "Forms sent and the email received by the right person",
          "A test booking or order from start to finish",
          "Domain connected, with the secure padlock showing",
          "Titles and descriptions written for each main page",
          "Large images reduced and unused apps removed",
          "Privacy and cookie settings reviewed",
          "The site owned by your Wix account, not ours",
        ],
      },
      {
        h: "Working in your account",
        p: [
          "Your Wix site should belong to you. You invite us as a collaborator, we do the work and you remove our access when it is finished. You pay Wix directly for the plan and the domain, so there is no middleman if we stop working together.",
        ],
      },
    ],
    faqs: [
      { question: "Can you fix a Wix site I built myself?", answer: "Yes. Send the address and tell us what bothers you. We will say what can be fixed in place and whether anything needs rebuilding." },
      { question: "Is Wix good for SEO?", answer: "It covers what most small businesses need, including titles, redirects and structured data. Useful pages and clear local information matter more than the platform." },
      { question: "Can I edit the site after you finish?", answer: "Yes. We show you how to change text, images and prices, and point out the few areas to leave alone." },
      { question: "Can you add a feature that Wix does not have?", answer: "Often, using Velo or an outside service. We check the limits first. If the feature would be fragile on Wix, we will tell you." },
    ],
    related: ["web-development", "wix-to-wordpress-migration", "local-seo", "website-redesign"],
    articles: ["ai-website-builder-vs-professional-developer", "finish-website-created-with-chatgpt"],
    closing: ["Send us your Wix address", "Tell us what you want to change. If the site is not published yet, a preview link is fine."],
  },
];
