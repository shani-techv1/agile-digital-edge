export const migrationPages = [
  {
    slug: "cms-migration",
    group: "Migration and support",
    updated: "2026-12-30",
    name: "CMS Migration Services",
    card: "Move a website to a new CMS with content, URLs, integrations and search visibility planned from the start.",
    eyebrow: "CMS migration and replatforming",
    h1: "CMS Migration Services for Business Websites",
    seoTitle: "CMS Migration Services & Replatforming | Agile Digital Edge",
    seoDescription:
      "CMS migration services covering content mapping, redirects, forms, integrations, testing and post-launch monitoring. Request a CMS migration assessment.",
    intro:
      "We move websites from legacy, proprietary and custom content management systems to platforms your team can run. Content, URLs, metadata, forms and integrations are mapped before anything is built, so launch day holds fewer surprises.",
    cta: "Request a CMS Migration Assessment",
    secondary: ["See the migration process", "#process"],
    answer: [
      "What is included in a CMS migration service?",
      "A CMS migration service moves your content, media, metadata, URLs, forms and integrations from one content management system to another. The work covers an inventory of the current site, field-by-field content mapping, a rebuild of templates, a redirect plan, trial imports, testing on staging, a controlled launch and monitoring afterwards. Copying the content is usually the smaller part of the job.",
    ],
    sections: [
      {
        h: "When a CMS migration is worth doing",
        p: [
          "A new platform costs money, takes staff time and puts search traffic at risk for a period. It makes sense when the current system is blocking work that matters, and when that problem cannot be fixed where it is.",
        ],
        cards: [
          ["Editors wait for developers", "Simple page changes need a ticket, a developer and a release. Campaigns slip because publishing is slow."],
          ["The platform is a liability", "The vendor has ended support, the one developer who knew the system has left, or security updates no longer arrive."],
          ["Integrations keep breaking", "Forms, CRM sync, search or gated content depend on custom code nobody wants to touch."],
          ["Structure has run out", "Regions, brands or content types were added as workarounds, and the site is now hard to extend or report on."],
        ],
        after: [
          "If the real complaint is an old design or slow hosting, a redesign or a performance project may solve it for less. We will say so during the assessment.",
        ],
      },
      {
        h: "What we migrate",
        p: ["The list below is the starting point for scoping. Each line needs an owner and a decision: move it, change it or retire it."],
        list: [
          "Pages, articles, products, downloads and archived content",
          "Content relationships such as authors, categories, tags and related items",
          "Images, video, PDFs and their alt text and captions",
          "Titles, meta descriptions, canonicals and social tags",
          "Existing redirects, including ones set up years ago",
          "Structured data and XML sitemaps",
          "Forms, notifications and the CRM fields they fill",
          "Search, gated content, logins and subscriptions",
          "Language versions and regional sites",
          "User roles, approval steps and scheduled publishing",
          "Analytics, tag manager and conversion tracking",
          "Third-party scripts, feeds and API connections",
        ],
      },
      {
        id: "process",
        h: "How a migration runs",
        steps: [
          ["Assessment", "We crawl the site, export what we can and compare it with analytics and Search Console. You get an inventory, a list of risks and a recommended scope."],
          ["Content model and URL map", "Every source field is matched to a destination field. Every indexable URL is marked keep, redirect, merge or retire. This document drives the rest of the project."],
          ["Trial import", "A small, awkward sample goes first: the longest article, the page with nested tables, the post with missing images. Problems found here are cheap to fix."],
          ["Build and integrate", "Templates, blocks, forms and integrations are rebuilt on staging while import scripts are refined."],
          ["Full import and validation", "Item counts, metadata, internal links and media are compared between old and new. Editors review real content and learn the new system while doing it."],
          ["Launch", "A short content freeze, a final delta import, redirects, tracking checks and a rollback plan with a named decision maker."],
          ["Monitoring", "We watch crawl errors, redirects, indexing, forms and conversions, and fix what the first weeks reveal."],
        ],
      },
      {
        h: "Keeping forms and integrations working",
        p: [
          "Forms are where migrations quietly lose money. The page looks right, the visitor sees a thank-you message, and the lead never reaches sales. We list every form with its fields, validation, notifications, hidden values, consent wording and destination system. Each one is then submitted on staging and again on the live site, and the record is checked in the CRM rather than assumed.",
          "The same applies to search, gated downloads, marketing automation and personalization. If a feature cannot move across unchanged, you will know before the build starts and can choose between a replacement, a custom integration or dropping it.",
        ],
      },
      {
        h: "What drives CMS migration cost",
        p: [
          "Page count matters less than most people expect. Two thousand articles that share one clean template can be simpler to move than 150 pages that were each built by hand.",
        ],
        table: {
          caption: "Factors that affect CMS migration cost",
          head: ["Factor", "Lower effort", "Higher effort"],
          rows: [
            ["Access to content", "Database access or a working API", "No export, so content has to be crawled and parsed"],
            ["Content structure", "A few consistent types", "Page-builder layouts and one-off pages"],
            ["URLs", "Structure stays the same", "New structure, merged sections, old redirect chains"],
            ["Integrations", "Analytics and one form tool", "CRM, single sign-on, payments, gated content"],
            ["Languages", "One", "Several, with linked translations"],
            ["Design", "Current design is reproduced", "Redesign in the same project"],
            ["Content changes", "Site can freeze for a day or two", "Daily publishing needs delta imports"],
          ],
        },
        after: [
          "We quote after the assessment, because a figure given before anyone has looked at the source system is a guess. The quote separates build, import and post-launch work so you can compare it with other proposals.",
        ],
      },
      {
        h: "How long a migration takes",
        p: [
          "A small site with clean exports can move in a few weeks. A site with several content types and integrations usually takes a few months. Large or multilingual sites are planned in batches. The biggest delays tend to come from content decisions and access to systems, so naming one person who can settle both is the most useful thing you can do early.",
        ],
      },
      {
        h: "Search visibility during a migration",
        p: [
          "Search engines have to recrawl every moved URL, so temporary movement is normal. [Google's site move documentation](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) says to expect ranking fluctuation, redirect straight to the final URL and keep redirects for at least a year. We plan around that guidance, and we do not promise that rankings will stay identical. Read more about our [website migration SEO service](/services/website-migration-seo).",
        ],
      },
    ],
    faqs: [
      { question: "Does changing CMS platforms hurt SEO?", answer: "It can, mostly when URLs change without redirects, content is dropped, or metadata is lost. A platform change on its own is not a penalty. Keep valuable URLs where possible, redirect the rest one to one, carry over titles, canonicals and structured data, and expect some movement while search engines recrawl the site." },
      { question: "How do we migrate forms and integrations when changing CMS?", answer: "List every form with its fields, notifications, consent wording and the system it feeds. Rebuild each one on staging, submit a test entry and confirm the record arrives in the CRM with the right values. Repeat on the live site after launch. Treat search, gated content and marketing automation the same way." },
      { question: "Can you migrate a site without access to the old CMS?", answer: "Often, yes. If there is no database access or export, content can be collected from the public pages and restructured. It takes longer, and anything not visible on the page, such as drafts, private fields or revision history, may not be recoverable." },
      { question: "What usually drives CMS migration cost?", answer: "Content structure, access to the source system, the number of integrations, URL changes, languages and whether a redesign is included. Raw page count is a weaker guide. An assessment turns those factors into a scope and a quote." },
      { question: "Can we keep publishing while the migration is under way?", answer: "Yes. Editors keep working in the old CMS while the new one is built. Before launch there is a short content freeze, and anything published since the main import is brought over in a final delta import." },
    ],
    related: ["custom-cms-to-wordpress-migration", "website-migration-seo", "enterprise-cms-migration", "website-maintenance"],
    articles: ["cms-migration", "migrate-to-wordpress-from-another-cms", "cms-migration-cost", "cms-migration-mistakes", "choose-cms-migration-company"],
    closing: ["Find out what your migration involves", "Send the site address, the current CMS and the platform you are considering, if any. We will reply with questions, obvious risks and a suggested first step."],
  },
  {
    slug: "custom-cms-to-wordpress-migration",
    group: "Migration and support",
    updated: "2026-12-30",
    name: "Custom CMS to WordPress Migration",
    card: "Get content out of a bespoke or proprietary CMS and into a WordPress build your team can edit.",
    eyebrow: "Proprietary and bespoke systems",
    h1: "Custom CMS to WordPress Migration",
    seoTitle: "Custom CMS to WordPress Migration | Agile Digital Edge",
    seoDescription:
      "Move from a custom or proprietary CMS to WordPress. We extract the content, model it properly, map redirects and test before launch. Discuss your migration.",
    intro:
      "Custom systems rarely come with an export button. We work out how your content is stored, extract it, rebuild it as structured WordPress content and keep the URLs people and search engines already use.",
    cta: "Discuss Your WordPress Migration",
    secondary: ["How to choose a migration expert", "#choose-an-expert"],
    answer: [
      "How do you migrate a custom CMS to WordPress?",
      "Start by finding out how the custom CMS stores content: database tables, files, an API or only rendered pages. Map each content type to WordPress posts, pages, custom post types and fields. Write import scripts, run them on a small sample, fix the gaps, then import everything to staging. Keep or redirect every indexed URL, test forms and integrations, and launch with a rollback plan.",
    ],
    sections: [
      {
        h: "Why custom systems need a different approach",
        p: [
          "WordPress has [ready-made importers](https://developer.wordpress.org/advanced-administration/wordpress/import/) for well-known platforms. A bespoke CMS has none, and its documentation is often one person's memory. Three things tend to cause trouble:",
        ],
        cards: [
          ["Content mixed with layout", "Articles stored as full HTML, with inline styles, shortcodes or template tags that mean nothing outside the old system."],
          ["Hidden relationships", "Authors, categories and related items linked by numeric IDs across several tables, sometimes with orphaned records."],
          ["Unusual URLs", "Query strings, mixed case, file extensions or language codes that have earned links for years and need precise redirects."],
        ],
      },
      {
        h: "Four ways to get the content out",
        table: {
          caption: "Content extraction methods for custom CMS platforms",
          head: ["Method", "Best when", "Watch for"],
          rows: [
            ["Direct database access", "You control the hosting (MySQL, PostgreSQL, SQL Server)", "Undocumented fields and encoding problems"],
            ["API or feed", "The system exposes JSON or XML", "Rate limits and fields the API leaves out"],
            ["Vendor export", "A supplier hosts the platform", "Contract terms, delays and incomplete files. Ask early"],
            ["Structured crawl", "Nothing else is available", "Drafts and private data are not visible, so they cannot be collected"],
          ],
        },
        after: ["If a supplier controls your data, check the contract before announcing the move. Notice periods and export fees are easier to negotiate while you are still a customer."],
      },
      {
        h: "Modeling the content in WordPress",
        p: [
          "Pasting old HTML into the WordPress editor gets a site live quickly and creates a second legacy system. We separate content from presentation instead. Case studies, team members, locations or courses become custom post types with their own fields. Categories and tags are cleaned before import. Inline styles are stripped, and embedded widgets are replaced with blocks editors can manage.",
          "Editors should be able to add the next page without calling us. During the build they get a staging site with their own content in it, which shows missing fields far sooner than a demo with sample text.",
        ],
      },
      {
        h: "What happens at each stage",
        steps: [
          ["Discovery", "Access to the database or files, a full crawl, and a list of content types, forms, users and integrations."],
          ["Field mapping", "A spreadsheet showing each old field, its WordPress destination and any clean-up rule. You approve it before scripts are written."],
          ["Repeatable import", "Scripts can run many times without creating duplicates, so fixes are made in the script and not by hand across hundreds of posts."],
          ["Theme and blocks", "Your current design is rebuilt, or a new one is applied, using editable blocks and patterns."],
          ["Redirect mapping", "Old URLs are matched to new ones, including paginated archives, file downloads and retired sections."],
          ["Validation", "Counts, dates, authors, media and metadata are compared with the source. A person reads a sample from each content type."],
          ["Cutover", "Final delta import, redirects, form tests and tracking checks. The old site stays available until sign-off."],
        ],
      },
      {
        id: "choose-an-expert",
        h: "How do I choose an expert to migrate a custom CMS to WordPress?",
        p: [
          "Choose someone who asks about your data before your design. A capable custom CMS migration expert will want database access or an export sample, will explain how redirects are built and tested, and will show you a trial import before asking you to approve the full one. Be wary of a fixed price given without seeing the source system, and of any promise that rankings will not move.",
          "Use these questions to compare vendors:",
        ],
        table: {
          caption: "Vendor evaluation checklist for a custom CMS to WordPress migration",
          head: ["Ask", "A good answer", "A warning sign"],
          rows: [
            ["How will you extract our content?", "Names a method after looking at your system, plus a fallback", "“We have a plugin for that”"],
            ["Can we see a trial import?", "Yes, using your most complicated pages", "Shows a demo site with sample content"],
            ["Who builds the redirect map?", "They do, you approve it, and it is tested against a full crawl", "“WordPress handles redirects”"],
            ["What happens to forms and integrations?", "An inventory, test submissions and a check in the receiving system", "Not mentioned until you ask"],
            ["How do you handle content published during the build?", "A freeze window and a delta import", "Manual copy and paste at the end"],
            ["What if launch goes wrong?", "A written rollback plan and a named decision maker", "“That never happens”"],
            ["What do we own?", "Code, scripts, content and accounts, stated in the contract", "Hosting or theme locked to the supplier"],
            ["What about our rankings?", "Explains the risk, the plan and the monitoring", "Guarantees no change"],
          ],
        },
        after: ["Ask for the names and roles of the people who will do the import, and speak to one of them before you sign. Our own answers to these questions are part of every proposal."],
      },
      {
        h: "When WordPress is the wrong destination",
        p: [
          "If the custom system is really an application, with complex permissions, calculations or real-time data, WordPress may only suit the public content. In that case it can run the marketing site while the application stays separate, connected through an API. A [headless Next.js front end](/services/nextjs-development) is another option when the design or performance needs go beyond a theme.",
        ],
      },
    ],
    faqs: [
      { question: "Can you migrate a website off a proprietary CMS to WordPress?", answer: "Yes, provided you have the right to the content and some way to reach it, such as database access, an export, an API or the public pages. The method affects cost and completeness, so it is the first thing we check." },
      { question: "Will our URLs stay the same?", answer: "Usually most of them can. WordPress permalinks and custom post types cover many patterns. Where an old URL cannot be reproduced, such as one with query strings, it gets a permanent redirect to the closest matching page." },
      { question: "How long does a custom CMS to WordPress migration take?", answer: "It depends on access to the data, the number of content types and the integrations. A small, well-structured site may take a few weeks and a complex one several months. We give a schedule after the discovery stage, once a sample import has been tested." },
      { question: "Will moving to WordPress improve our rankings?", answer: "Not by itself. WordPress gives you direct control over titles, canonicals, redirects and structured data, and that helps if you use it. Rankings still depend on content quality, technical setup and competition." },
      { question: "Who maintains the site afterwards?", answer: "Your team, us or another developer. WordPress skills are widely available, which is one reason to leave a bespoke system. We hand over documentation, and maintenance can be arranged separately." },
    ],
    related: ["cms-migration", "wordpress-development", "website-migration-seo", "white-label-wordpress-development"],
    articles: ["migrate-to-wordpress-from-another-cms", "cms-migration", "migrate-custom-cms-to-wordpress", "choose-cms-migration-company"],
    closing: ["Tell us what your CMS runs on", "A short note about the system, who hosts it and roughly how much content it holds is enough for us to suggest an extraction method and a next step."],
  },
  {
    slug: "website-migration-seo",
    group: "Migration and support",
    updated: "2026-12-30",
    name: "Website Migration SEO Services",
    card: "Redirect mapping, technical checks and monitoring for a CMS change, redesign or domain move.",
    eyebrow: "SEO for CMS changes, redesigns and domain moves",
    h1: "Website Migration SEO Services",
    seoTitle: "Website & CMS Migration SEO Services | Agile Digital Edge",
    seoDescription:
      "SEO support for CMS migrations, redesigns and domain changes: URL mapping, redirects, metadata, staging checks and monitoring. Get a website migration plan.",
    intro:
      "Most traffic lost in a migration is lost before launch, in a redirect map nobody finished or a template that dropped its canonical tags. We work alongside your developers, or as your developers, to find those problems while they are still cheap to fix.",
    cta: "Get a Website Migration Plan",
    secondary: ["See the checklist", "#checklist"],
    answer: [
      "How can a website be migrated while protecting organic traffic?",
      "Record how the current site performs, then keep the URLs that earn traffic or links. Redirect every changed URL once, straight to its closest equivalent. Carry over content, titles, canonicals, internal links and structured data, and test them on staging with a full crawl. After launch, watch crawl errors and landing pages daily at first. This lowers the risk, but no method removes it.",
    ],
    sections: [
      {
        h: "What changes, and how risky it is",
        table: {
          caption: "SEO risk by type of website migration",
          head: ["Type of change", "What search engines see", "Main SEO work"],
          rows: [
            ["Hosting only", "Same URLs and content, new server", "DNS timing, crawl access, server speed"],
            ["CMS change, same URLs", "New HTML at existing addresses", "Metadata, headings, links and schema parity"],
            ["CMS change, new URLs", "Addresses and HTML both change", "Redirect map, internal links, sitemap"],
            ["Redesign", "Content or navigation may shrink", "Content parity, link depth, page speed"],
            ["Domain change", "Every URL moves to a new host", "Redirects, Change of Address, brand signals"],
            ["Merging sites", "Overlapping pages compete", "Choosing surviving pages and combining content"],
          ],
        },
        after: ["Several of these at once make problems hard to diagnose. Where the schedule allows, we suggest separating a redesign from a URL change."],
      },
      {
        h: "What we deliver",
        cards: [
          ["Performance baseline", "Landing pages, queries, links and conversions recorded before anything moves, so later comparisons are fair."],
          ["URL decision map", "Every known URL marked keep, redirect, merge or retire, with the reason. Sources include crawls, analytics, Search Console, sitemaps and old redirects."],
          ["Template requirements", "Written rules for titles, canonicals, headings, pagination, hreflang and structured data that developers can build and test against."],
          ["Staging audit", "A crawl of the new site compared with the old one, listing missing pages, changed titles, blocked resources and lost internal links."],
          ["Launch support", "Checks on robots.txt, noindex tags, sitemaps, redirects and tracking in the first hours after release."],
          ["Post-launch reports", "A clear account of what moved, what is expected and what needs a fix."],
        ],
      },
      {
        id: "checklist",
        h: "Migration SEO checklist",
        p: ["Use this whether or not you work with us."],
        cards: [
          ["Before the build", "Export all URLs from four sources, not one. Record top pages and queries. List pages with external links. Agree which content is being removed and why."],
          ["On staging", "Block indexing with a password, not only robots.txt. Test every redirect. Compare titles, headings, canonicals and word counts. Check that content appears in the HTML, not only after scripts run."],
          ["On launch day", "Remove staging blocks. Confirm redirects return 301 or 308 in one hop. Submit the new sitemap. Test forms and analytics on the live domain."],
          ["In the first month", "Review 404s and redirect chains. Watch indexing of priority pages. Compare landing pages with the baseline, not just total clicks."],
        ],
      },
      {
        h: "Redirect rules we follow",
        p: ["These come from Google's own [site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) and from what causes trouble in practice."],
        list: [
          "Send each old URL to the page that best answers the same need",
          "Do not redirect removed pages to the homepage. A 404 or 410 is more honest",
          "Point straight to the final address, with no chains",
          "Update internal links so the site does not depend on its own redirects",
          "Keep redirects for at least a year, and longer where people still use them",
          "Include images and PDFs that receive traffic or links",
          "Test with real URLs from server logs, not only the tidy ones",
        ],
      },
      {
        h: "What happens to rankings after a move",
        p: [
          "Google says a small or medium-sized site can take a few weeks for most pages to move in its index, and larger sites take longer. Expect some fluctuation while that happens. A dip that keeps deepening after several weeks, or that affects one template or section, usually points to something fixable: a blocked directory, thinner content or missing redirects.",
          "If a migration has already gone badly, start with the old URLs. Archived crawls, server logs and Search Console history are often enough to rebuild a redirect map after the event.",
        ],
      },
      {
        h: "Working with your developers or agency",
        p: [
          "We can join as the SEO partner on someone else's build, reviewing requirements and staging and leaving the code to them. We can also run the whole [CMS migration](/services/cms-migration), which keeps development and SEO decisions with one team. Agencies can bring us in under their own brand through our [white-label service](/white-label-software-developer).",
        ],
      },
    ],
    faqs: [
      { question: "Can you migrate a CMS without losing rankings?", answer: "Nobody can guarantee that. Careful URL mapping, content parity and testing remove the common causes of lasting loss. Temporary movement is normal while search engines recrawl the site, and Google says so in its own guidance." },
      { question: "When should SEO get involved in a migration?", answer: "Before the site structure and templates are agreed. Changing a URL pattern on paper takes minutes. Changing it a week before launch affects redirects, internal links, tracking and testing." },
      { question: "How long should redirects stay in place?", answer: "Google recommends at least one year. For pages with external links or steady visits, keeping them indefinitely is better for users and costs very little." },
      { question: "Should we redesign and migrate at the same time?", answer: "It is possible, and sometimes it is the only practical choice. It also makes traffic changes harder to explain, because layout, content and URLs all moved together. If you combine them, keep content and URLs as stable as you can." },
      { question: "Can you help after a migration has gone wrong?", answer: "Yes. We compare the old and new URLs, find missing redirects, blocked pages and lost content, and rank the fixes by likely effect. The sooner it is looked at, the more can usually be recovered." },
    ],
    related: ["cms-migration", "technical-seo", "custom-cms-to-wordpress-migration", "seo"],
    articles: ["cms-migration", "website-migration-seo-checklist", "wordpress-seo-checklist", "cms-migration-mistakes"],
    closing: ["Plan the move before the build starts", "Share the current domain, what is changing and the target launch date. If launch is close, say so and we will start with the redirects."],
  },
  {
    slug: "enterprise-cms-migration",
    group: "Migration and support",
    updated: "2026-12-30",
    name: "Enterprise CMS Migration",
    card: "Phased migration for publishers, multi-site groups and large content libraries.",
    eyebrow: "Large, multi-site and multilingual platforms",
    h1: "Enterprise CMS Migration for Large Content Libraries",
    seoTitle: "Enterprise CMS Migration Services | Agile Digital Edge",
    seoDescription:
      "Phased CMS migration for publishers, multi-site groups and multilingual websites: governance, batch imports, permissions and rollback. Request an estimate.",
    intro:
      "With tens of thousands of pages, several site owners and a publishing schedule that cannot stop, the hard part is coordination. We break large migrations into batches that can be tested, reversed and signed off one at a time.",
    cta: "Request a Migration Cost Estimate",
    secondary: ["Compare rollout options", "#rollout"],
    answer: [
      "How do you migrate a large website from one CMS to another?",
      "Split the site into batches by section, brand or language, and move the lowest-risk one first. Use repeatable import scripts with automatic checks on counts, fields and links. Run delta imports so publishing can continue. Redirect each batch as it goes live, compare it with its own baseline, and hold the next batch until the current one is stable.",
    ],
    sections: [
      {
        h: "Where large migrations get stuck",
        cards: [
          ["Nobody owns the archive", "Years of content with no agreed rule for what stays. Without a decision, everything is migrated, including what should have been retired."],
          ["Local teams have local needs", "Regional or departmental editors rely on exceptions that central teams have never seen."],
          ["Permissions were never written down", "Roles built up over years. Moving them blindly either locks people out or gives everyone too much access."],
          ["Publishing never pauses", "A newsroom or product team cannot accept a two-week freeze, so the import has to catch up with live changes."],
        ],
      },
      {
        id: "rollout",
        h: "Three ways to roll out",
        table: {
          caption: "Enterprise CMS migration rollout approaches",
          head: ["Approach", "Suits", "Trade-off"],
          rows: [
            ["Single cutover", "One site with consistent templates and a quiet period", "Shortest overlap, but the largest single risk"],
            ["Section by section", "Publishers and large resource centers", "Two systems run together behind a proxy for a time"],
            ["Site by site", "Groups with several brands or countries", "Early sites shape the template, so choose the pilot with care"],
          ],
        },
        after: ["Google suggests moving small and medium sites in one go. Large sites can move a section at a time, which makes problems easier to isolate."],
      },
      {
        h: "Decisions to make before development",
        list: [
          "Which content is kept, merged, archived or removed, and who decides",
          "Which components are shared and which can vary by region or brand",
          "Whether translations are linked, independent or a mix",
          "How roles, approval steps and scheduled publishing should work",
          "What the audit trail and retention rules require",
          "Which system is the source of truth for product, author or location data",
          "How single sign-on and account removal will be handled",
          "What must be true before each batch goes live",
        ],
      },
      {
        h: "Moving content at scale",
        p: [
          "At this size, manual checking cannot be the main safeguard. Import scripts log every item with its source ID, so a failed record can be found and rerun. Automated comparisons cover counts by type and year, empty fields, missing media, broken links and changed titles. People then review samples, weighted towards high-traffic and unusual pages.",
          "Media libraries deserve their own plan. Duplicates, oversized originals and files with no rights information are common. Cleaning them before import cuts storage, transfer time and later confusion.",
        ],
      },
      {
        h: "Multilingual and multi-site structure",
        p: [
          "Language versions carry relationships that a plain export loses. We map translation groups, language codes, hreflang and fallback rules, and check that untranslated pages behave the same way everywhere. For groups with several sites, the main question is how much freedom local teams get. A shared component library with locked brand elements and open content areas tends to hold up better than either full control or none.",
        ],
      },
      {
        h: "Choosing the destination platform",
        p: [
          "We work with WordPress, Optimizely, Sanity, Contentful and custom Next.js front ends. The right choice depends on editor skills, integration needs, hosting rules and the size of the team that will maintain it. WordPress suits editorial teams who want familiar tools and a wide hiring market. A headless CMS suits organizations that publish the same content to several channels and have developers available to support it.",
          "If you have already chosen a platform, we can work with that decision and your existing partner.",
        ],
      },
      {
        h: "Go-live and rollback",
        p: ["Each batch has entry criteria, a runbook, a named decision maker and a time limit for calling a rollback. Your old system stays intact, and read-only if possible, until the last batch has been accepted. We also agree what counts as normal movement in traffic, so an expected dip does not trigger a rushed reversal."],
      },
    ],
    faqs: [
      { question: "What is the best platform for migrating a large media site from a legacy CMS?", answer: "There is no single best platform. WordPress is a strong option when editors need speed, familiar tools and a broad pool of developers. A headless CMS fits when the same content feeds apps and other channels. Test both against real editorial tasks before deciding." },
      { question: "How do we migrate a large content library without hurting SEO?", answer: "Decide what to keep first, preserve URLs where possible and move in batches with one-hop redirects. Compare each batch with its own baseline before starting the next. Large sites should expect a longer period of recrawling than small ones." },
      { question: "Can regional teams keep publishing locally?", answer: "Yes, if the permissions are designed for it. A common pattern is central control of templates and brand elements, with local control of pages, news and campaigns, plus approval steps where legal or brand review is needed." },
      { question: "How do you make sure access and permissions work after the move?", answer: "Current roles are exported and reviewed, then mapped to a smaller set in the new system. Test accounts for each role try real tasks on staging, including the things they should not be able to do." },
      { question: "Can you work with our internal IT and security teams?", answer: "Yes. We can work inside your repositories, ticketing and review process. Security, hosting and data-handling requirements are agreed before access is given." },
    ],
    related: ["cms-migration", "website-migration-seo", "nextjs-development", "offshore-software-development"],
    articles: ["cms-migration", "migrate-large-content-website-to-wordpress", "cms-migration-cost"],
    closing: ["Start with a scoped assessment", "Tell us how many sites, languages and content types are involved, and what is forcing the timing. We will suggest a pilot batch and what an estimate would need."],
  },
  {
    slug: "website-maintenance",
    group: "Migration and support",
    updated: "2026-12-30",
    name: "Website Maintenance Services",
    card: "Updates, fixes, backups and small improvements for WordPress, Shopify, WooCommerce and custom sites.",
    eyebrow: "Ongoing support",
    h1: "Website Maintenance Services for Business and Ecommerce Sites",
    seoTitle: "Website Maintenance Services & Support | Agile Digital Edge",
    seoDescription:
      "Website maintenance for WordPress, WooCommerce, Shopify and custom sites: updates, backups, fixes, speed and small improvements. Ask for a support plan.",
    intro:
      "A website needs attention after launch: software updates, broken forms, expired integrations and the small changes that never justify a project. We take that work on, including for sites built by someone else.",
    cta: "Ask for a Maintenance Plan",
    secondary: ["See what is covered", "#covered"],
    answer: [
      "What do website maintenance services include?",
      "Website maintenance covers the routine work that keeps a site secure, working and current: software and plugin updates, backups with restore tests, uptime and form checks, bug fixes, performance reviews and minor content or design changes. The agreement should state the hours included, response times, what counts as extra work and who holds access to hosting and domains.",
    ],
    sections: [
      {
        id: "covered",
        h: "What maintenance covers",
        cards: [
          ["Updates, tested first", "Core, plugin, theme and package updates are applied on staging where the setup allows, checked, then released."],
          ["Backups you can restore", "A backup that has never been restored is only a hope. We check that a recovery works and note how long it takes."],
          ["Forms and checkout", "Test submissions and orders on a schedule, because these fail silently and cost the most."],
          ["Fixes", "Layout faults, errors, broken links and problems caused by browser or third-party changes."],
          ["Speed and search health", "Regular checks on page weight, Core Web Vitals, crawl errors and index coverage."],
          ["Small improvements", "New sections, landing pages, tracking changes and content updates within your agreed hours."],
        ],
      },
      {
        h: "What each platform needs",
        table: {
          caption: "Maintenance needs by website platform",
          head: ["Platform", "Main maintenance work", "Often overlooked"],
          rows: [
            ["WordPress", "Core, theme and plugin updates, database care", "Abandoned plugins and unused admin accounts"],
            ["WooCommerce", "All of the above, plus payment, tax and shipping checks", "Order email delivery and failed scheduled actions"],
            ["Shopify", "Theme versions, app reviews, API version changes", "Code left behind by apps that were removed"],
            ["Next.js or React", "Package updates, builds and hosting", "Expired keys and unmonitored API errors"],
            ["Older custom CMS", "Security limits, server support, risk containment", "Whether maintaining it still costs less than [migrating](/services/cms-migration)"],
          ],
        },
      },
      {
        h: "Taking over a site we did not build",
        p: [
          "Many clients come to us because the original developer is no longer available. We begin with a handover review before making changes, so nobody is surprised later.",
        ],
        steps: [
          ["Secure access", "Confirm who owns the domain, hosting, repository, analytics and paid licenses. Ownership gaps are fixed first."],
          ["Take a clean copy", "A full backup and a working staging version, so tests do not touch live visitors."],
          ["Review the condition", "Outdated software, custom edits to core files, security concerns and performance problems, ranked by risk."],
          ["Agree the plan", "Urgent fixes, routine tasks, response expectations and anything we recommend replacing."],
        ],
      },
      {
        h: "How support is arranged",
        p: [
          "Most clients choose an agreed number of hours each month or year. Others prefer to pay for work as it arises, which suits stable sites with few changes. Our [web packages](/web-packages) include annual maintenance hours. For other sites, the quote depends on the platform, the number of integrations, how often content changes and the response times you need.",
          "Response times and working hours are written into the agreement. If you need cover outside normal hours or for a sales event, tell us in advance so it can be staffed properly.",
        ],
      },
      {
        h: "A sensible maintenance rhythm",
        table: {
          caption: "Suggested website maintenance schedule",
          head: ["When", "Tasks", "Why it matters"],
          rows: [
            ["Every week", "Security releases, uptime, form and checkout tests", "Catches the faults that lose enquiries and orders"],
            ["Every month", "Routine updates, backup check, broken links, error logs", "Keeps small problems from building up"],
            ["Every quarter", "Speed review, user access review, plugin and app clean-up", "Removes risk and weight nobody notices day to day"],
            ["Every year", "Domain and license renewals, hosting review, restore rehearsal", "Avoids expired services and untested backups"],
          ],
        },
        after: ["A quiet brochure site needs less than this, and a busy store needs more. We adjust the schedule to the cost of something going wrong."],
      },
      {
        h: "What maintenance does not cover",
        p: ["Clear limits prevent disagreements. These are usually quoted separately:"],
        list: [
          "Full redesigns or new features that need planning and design",
          "Third-party licenses, hosting, domains and app subscriptions",
          "Recovering a site that was compromised before we took it on",
          "Ongoing SEO, content writing and advertising",
          "Legal, accessibility or security certification",
        ],
      },
      {
        h: "Support for agencies",
        p: ["If your agency hosts or manages client websites, we can handle updates and fixes under your brand while you keep the client relationship. See [white-label development](/white-label-software-developer) for how that works."],
      },
    ],
    faqs: [
      { question: "Can you maintain a website another company built?", answer: "Yes. We review the code, hosting, access and licenses first, then tell you what is safe, what needs attention and whether anything should be replaced before regular support begins." },
      { question: "How much does website maintenance cost?", answer: "It depends on the platform, the number of plugins and integrations, how often you need changes and how quickly we must respond. A small brochure site needs far less than a busy store. We quote after a short review of the site." },
      { question: "How often should a website be updated?", answer: "Security releases should be applied as soon as they have been tested. Routine updates suit a weekly or monthly cycle depending on the site. Stores should avoid non-urgent releases just before a sale or peak season." },
      { question: "What happens to unused hours?", answer: "That is set in your agreement, so ask before signing. Whichever rule applies, you should receive a record of the time used and the work completed." },
      { question: "Do you provide emergency support?", answer: "Urgent cover can be included, with response times agreed in writing. We do not advertise a standard response time here because it depends on your platform, hours and the level of cover you choose." },
    ],
    related: ["wordpress-development", "woocommerce-development", "technical-seo", "cms-migration"],
    articles: ["why-is-your-wordpress-website-slow", "wordpress-seo-checklist", "ecommerce-website-maintenance-checklist"],
    closing: ["Hand over the routine work", "Send the site address, the platform and what is bothering you most. We will suggest a review and a support arrangement that fits."],
  },
];
