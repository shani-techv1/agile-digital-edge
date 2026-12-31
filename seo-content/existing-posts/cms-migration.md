---
title: "CMS Migration: A Complete Guide to Changing Platforms"
slug: cms-migration
seoTitle: "CMS Migration Guide: Plan, SEO, Steps and Checklist"
metaDescription: "A complete CMS migration guide: build a plan, map content, move forms and integrations, protect SEO, test, launch and know when replatforming can wait."
category: CMS Migration
primaryKeyword: cms migration
secondaryKeywords: [cms replatforming, cms to cms migration, cms migration plan, cms migration seo, website content migration]
featuredImage: "Two website frames joined by a bridge made of content blocks, with check marks on each block."
imageAlt: "Content blocks moving from one CMS to another during a migration"
replaces: https://blog.agiledigitaledge.com/cms-migration/
published: 2026-09-29
h1: "CMS Migration: A Complete Guide to Changing Platforms"
canonical: https://blog.agiledigitaledge.com/cms-migration/
status: replacement ready for review
author: Agile Digital Edge
schemaType: BlogPosting
serviceLinks:
  - https://agiledigitaledge.com/services/cms-migration
relatedArticles:
  - https://blog.agiledigitaledge.com/website-migration-seo-checklist/
  - https://blog.agiledigitaledge.com/migrate-large-content-website-to-wordpress/
  - https://blog.agiledigitaledge.com/cms-migration-cost/
  - https://blog.agiledigitaledge.com/migrate-custom-cms-to-wordpress/
references:
  - https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
---

Changing a CMS looks like a technology project. Most of the work is deciding: what to keep, where it should go, which addresses may change, and who can say that it is finished.

This guide takes you through those decisions in order. It applies to a company website, a publisher's archive or an online store, whichever platforms you are moving between.

**Short answer:** CMS migration means moving a website's content, functions and search settings from one content management system to another. The main steps are to audit the current site, map content and URLs, build the new CMS, run trial imports, connect forms and systems, test, launch and monitor. A good plan also includes redirects, training, a backup and a way to roll back.

## CMS migration, replatforming and redesign

People use these words loosely, which can cause trouble in contracts.

| Term | What changes |
| --- | --- |
| CMS migration | The system that stores and manages content |
| CMS replatforming | Usually the CMS plus surrounding technology, such as hosting, search or commerce |
| Redesign | Layout, visual style and user experience |
| Content migration | Only the content, for example pages, files and data |

You can do them together. The more you combine, the harder it is to find the cause of a problem. If traffic falls after you changed the CMS, design, text and URLs on one day, you have four suspects.

## Do you need to migrate at all?

Migration is worth considering when:

- editors need a developer for normal changes
- important software is no longer supported
- the CMS cannot meet security, language or approval needs
- integrations fail or cost too much to maintain
- several sites need to share content

It is not a good answer to unclear strategy, weak content or a slow approval culture. Those move with you.

### Can you improve things without switching platforms?

Often, yes. Try these before committing:

1. Remove unused plugins and scripts.
2. Improve editor templates and training.
3. Upgrade the current CMS to a supported version.
4. Rebuild only the front end and keep the CMS as the content source.
5. Place a new section on another system under the same domain.

If a small change solves the problem you named, stop there.

## Create a CMS migration plan

A useful plan fits on a few pages and answers eight questions:

| Part | Question |
| --- | --- |
| Goal | What should be better, and how will we measure it? |
| Scope | Which sites, languages, content and functions are included? |
| Decisions | Who approves content, design, SEO and launch? |
| Content | What do we keep, merge, rewrite or retire? |
| Technology | How do we export, transform and import data? |
| Risks | What could stop sales, leads or publishing? |
| Launch | When do we freeze changes, and who is on call? |
| Rollback | What triggers it, and how do we recover new data? |

A measurable goal could be: "An editor can publish a standard landing page in under 45 minutes without a developer." You can test that. "Improve flexibility" cannot be tested.

## Step 1: Audit content, functions and data

Collect URLs from a crawl, sitemaps, Search Console, analytics, backlinks and the CMS itself. No single source is complete.

For each content type, record the number of items, fields, relationships, owner and files. For each function, record who uses it and what happens when it fails.

Do not forget:

- downloadable files
- redirects from the last migration
- landing pages used in advertising
- email templates that link to the site
- logged-in areas
- scripts added through a tag manager

## Step 2: Decide what deserves to move

Use evidence from the last 12 months: visits, enquiries, sales, links, legal duties and use by staff.

- **Keep** pages that work.
- **Update** useful pages with old facts.
- **Merge** pages that answer the same question.
- **Retire** pages with no user, business or legal reason to exist.

A low-traffic page is not always useless. A technical manual visited five times a month may help close large sales. Ask the people who use it.

## Step 3: Map the content model

Create a field map between the old and new CMS.

| Old CMS | New CMS | Decision |
| --- | --- | --- |
| Blog title | Article title | Copy |
| Author name as text | Author profile | Match to a person |
| Category and tags | Topic | Merge using an approved list |
| HTML body | Content blocks | Clean, then convert |
| Main image | Image with alt text | Copy, list missing text |
| SEO title | SEO title | Copy, flag duplicates |

This is the time to separate information from layout. If office hours appear in 40 pages as typed text, store them once.

## Step 4: Protect SEO

CMS migration SEO begins before the design is approved, because templates and URLs decide most of the result.

**Keep URLs where possible.** If they must change, map each old address to the closest matching new one. Google advises [permanent redirects directly to the final URL](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) and keeping them for at least a year.

**Compare each template** for title, description, main heading, body text, canonical, language tags, structured data, images and internal links.

**Record a baseline** for clicks, impressions, landing pages and conversions. Without it, you will argue from memory.

**Allow for movement.** Search engines need time to recrawl. No responsible company can promise that rankings will stay the same.

Use our [website migration SEO checklist](https://blog.agiledigitaledge.com/website-migration-seo-checklist/) for the full set of checks.

## Step 5: Build the new CMS around real tasks

Set up content types, user roles, templates and approval steps. Then ask two editors to complete real tasks on staging, such as changing a price, publishing an article and removing an expired event.

Watch without helping. Every question they ask is a missing label, field or guide.

## Step 6: Run trial imports

Do not wait for the design to be finished. Choose 20 to 50 items that include the longest, oldest and strangest pages. Import them, inspect the results, correct the script and repeat.

Content may be exported as XML, CSV, JSON, SQL or through an API. The format matters less than being able to run the process again. Keep the old ID with each new item, so an import can update it and avoid duplicates.

## Step 7: Migrate forms and integrations

Forms look simple and carry some of your most valuable data. Handle them in this order:

1. **List each form,** its page, fields, validation and consent text.
2. **Follow the data.** Note every email address, CRM, spreadsheet or automation that receives it.
3. **Remove what is no longer used.** Do not rebuild a notification to someone who left.
4. **Rebuild on staging** and use a test account in the receiving system.
5. **Compare records field by field,** including source, owner and consent.
6. **Test failures.** What happens if the CRM is offline?
7. **Repeat on the live site** immediately after launch.

Use the same method for login, payments, search and product data. Ask each outside supplier early about allowed domains, API keys and call limits.

## Step 8: Test in four ways

- **Data:** counts, empty fields, dates, characters and missing files
- **Function:** forms, search, login, checkout and permissions
- **Search:** status codes, redirects, metadata, links and crawl settings
- **People:** editors, keyboard users, mobile visitors and people who know the content

Agree beforehand which problems must stop the launch. A broken checkout should. A small spacing error should not.

## Step 9: Launch

1. Announce the content freeze.
2. Take a verified backup.
3. Import recent changes.
4. Switch the site.
5. Check robots.txt, redirects, forms and tracking on the live domain.
6. Submit the new sitemap.
7. Watch errors, enquiries and orders closely.

Keep the old system available in private. Turning it off on the first evening saves little and removes your best reference.

## Step 10: Monitor and close properly

Check errors and enquiries daily at first, then search data weekly. Compare the same season and page groups. Fix redirects that you missed.

Close the project only when content is accepted, staff are trained, documentation is available and someone owns the backlog.

## A sample timeline

This example is for a business site with around 300 pages, five content types and three integrations.

| Weeks | Work |
| --- | --- |
| 1 to 2 | Audit, goals and content decisions |
| 3 to 4 | Content model, URL map and design |
| 5 to 8 | CMS build and trial imports |
| 9 to 10 | Integrations and full staging import |
| 11 | Editor, SEO and functional tests |
| 12 | Fixes, final import and launch |
| 13 to 16 | Monitoring and corrections |

It is an illustration, not a promise. Late approvals and unknown data can change any schedule.

## CMS migration for publishers and large sites

Large archives need batches. Move one representative section, keep the rest on the old CMS and compare results before continuing. Run delta imports so journalists or editors can keep working.

The best platform for a large media site is the one that handles your permissions, publishing speed, search and integrations in a realistic test. Our guide to [migrating a large content website to WordPress](https://blog.agiledigitaledge.com/migrate-large-content-website-to-wordpress/) explains the process.

## CMS migration checklist

- [ ] The reason and success measure are written down
- [ ] Every URL has a keep, redirect, merge or retire decision
- [ ] Fields and relationships are mapped
- [ ] Difficult content has passed a trial import
- [ ] Forms and integrations are tested at both ends
- [ ] Old and new metadata have been compared
- [ ] Editors have completed real tasks
- [ ] Staging blocks will be removed at launch
- [ ] Backup and rollback have been tested
- [ ] One person can approve launch
- [ ] Post-launch monitoring has an owner

## Frequently asked questions

### What is CMS to CMS migration?

It is another name for moving a site from one CMS to another, for example Drupal to WordPress. The work includes data, templates, functions and URLs, not only text.

### How long does CMS migration take?

A small site can take a few weeks. A site with several content types and integrations often takes a few months. Large or multilingual sites can take longer.

### How much does it cost?

Data access, page types, integrations and URL changes influence cost more than page count. See [CMS migration cost](https://blog.agiledigitaledge.com/cms-migration-cost/).

### Does changing a CMS affect SEO?

It can. Changes to URLs, content, internal links and templates are the main reasons. Careful mapping and testing lower the risk.

### Should content be rewritten during migration?

Correct outdated pages, but avoid rewriting everything on launch day. Large text changes make it harder to understand traffic movements.

## Where to begin

Export your URLs and ask one question about each group: who would miss it? You will reduce the project before you spend anything on the new CMS.

For an outside view, [request a CMS migration assessment](https://agiledigitaledge.com/services/cms-migration). If your current system was built just for you, read [how to migrate a custom CMS to WordPress](https://blog.agiledigitaledge.com/migrate-custom-cms-to-wordpress/).
