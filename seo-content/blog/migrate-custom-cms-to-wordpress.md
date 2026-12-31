---
title: "How to Migrate a Custom CMS to WordPress"
slug: migrate-custom-cms-to-wordpress
seoTitle: "How to Migrate a Custom CMS to WordPress (2027 Guide)"
metaDescription: "Move a custom or proprietary CMS to WordPress step by step: get the content out, map fields, script the import, redirect URLs, test forms and plan rollback."
category: CMS Migration
primaryKeyword: custom cms to wordpress migration
secondaryKeywords: [migrate custom cms to wordpress, proprietary cms to wordpress, custom cms seo migration]
featuredImage: "Diagram: a database table on the left, a field-mapping sheet in the middle, WordPress post types on the right. Dark background, blue and green lines."
imageAlt: "Custom CMS fields mapped to WordPress post types"
h1: "How to Migrate a Custom CMS to WordPress"
canonical: https://blog.agiledigitaledge.com/migrate-custom-cms-to-wordpress/
status: draft ready for review
author: Agile Digital Edge
schemaType: BlogPosting
serviceLinks:
  - https://agiledigitaledge.com/services/custom-cms-to-wordpress-migration
relatedArticles:
  - https://blog.agiledigitaledge.com/cms-migration-cost/
  - https://blog.agiledigitaledge.com/choose-cms-migration-company/
  - https://blog.agiledigitaledge.com/website-migration-seo-checklist/
references:
  - https://developer.wordpress.org/advanced-administration/wordpress/import/
  - https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
---

Moving from Drupal or Blogger to WordPress is a known route. Moving from a system that one developer built in 2014 is not. There is no importer, the documentation is thin, and the person who understood the database may have left.

The work is still manageable if you take it in the right order.

**Short answer:** To migrate a custom CMS to WordPress, find out where the content is stored, map every field to a WordPress equivalent, and write an import script you can run repeatedly. Test it on your most awkward pages first. Then import everything to staging, redirect changed URLs, test forms and integrations, and launch with a rollback plan.

## Step 1: Find out what you have

Start with four lists:

1. **Content types.** Articles, pages, events, team members, downloads, products.
2. **URLs.** Combine a crawl, the XML sitemap, analytics and Search Console. Each source misses something.
3. **Functions.** Forms, search, logins, calculators, feeds and gated files.
4. **People.** Who publishes, who approves and who can delete.

Mark each item keep, change, merge or retire. Migrating ten years of expired event pages costs money and helps nobody.

## Step 2: Choose a way to extract the content

| Route | Use it when | Main limit |
| --- | --- | --- |
| Database | You control the hosting | Field names may be undocumented |
| API or feed | The CMS exposes JSON, XML or RSS | Some fields may be left out |
| Vendor export | A supplier hosts the system | Time, fees and incomplete files |
| Crawling the site | Nothing else works | Drafts and private fields are lost |

WordPress ships with [importers for a small set of platforms](https://developer.wordpress.org/advanced-administration/wordpress/import/), and plugins cover several more, along with CSV and XML files. None of them understands a bespoke database. In practice, you export your data to a clean format such as JSON or CSV, then import that.

If a supplier hosts the site, read the contract before you give notice. Ask what format the export comes in, whether images are included, and how long access continues after the contract ends.

## Step 3: Map fields before writing code

Create a sheet with one row per source field. Here is a short example for a case study:

| Old field | Example value | WordPress destination | Clean-up rule |
| --- | --- | --- | --- |
| cs_title | Warehouse system | Post title | None |
| cs_body | HTML with inline styles | Post content | Strip styles, keep headings |
| cs_client_id | 47 | "Client" taxonomy | Look up the name in another table |
| cs_date | 03/04/2019 | Publish date | Confirm day and month order |
| cs_hero | /uploads/IMG_22.JPG | Featured image | Import file, add alt text |
| cs_metadesc | (often empty) | SEO description | Leave empty, list for writers |

Dates, character encoding and empty fields cause a surprising share of import problems. Agreeing the rules here takes an afternoon. Fixing 2,000 posts later takes much longer.

This is also the moment to decide on structure. If the site has locations, courses or staff profiles, give each its own post type with proper fields. Pasting everything into standard pages gives editors the same mess in a new system.

## Step 4: Test with the ugly pages

Pick about 20 items: the longest article, the page with nested tables, an entry with no image, one with special characters, one with an embedded video. Import only those.

Check three things:

- Does the page look right without manual editing?
- Did relationships survive, such as author, category and related items?
- Can an editor change it without touching code?

Adjust the script and run it again. A good script stores the old ID with each new post, so a second run updates the item and does not create a duplicate. That one feature makes the rest of the project calmer.

## Step 5: Plan URLs and redirects

Keep an address if you reasonably can. WordPress permalinks and custom post types can reproduce many patterns. Where they cannot, send each old URL to the page that answers the same need.

Google's [site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) recommends redirecting straight to the final address and keeping redirects for at least a year. It also says that some ranking fluctuation is to be expected while pages are recrawled.

Custom systems often have URLs such as `/article.php?id=812`. These need rules that read the query string, which a basic redirect plugin may not handle. Test them with real examples from your server logs.

Do not point removed pages at the homepage. If there is no good equivalent, let the page return a 404 or 410.

## Step 6: Rebuild forms and integrations

List each form with its fields, required rules, notification addresses, consent text and destination. Then rebuild it, submit it and look for the record in the CRM. A thank-you message only proves that the page works.

Do the same for newsletter sign-up, site search, analytics events and any script that depends on a page element that will no longer exist.

## Step 7: Import, check and launch

After the full import to staging, compare numbers and then read pages. Numbers find missing items. Reading finds broken meaning.

**Automated checks**

- Item count for each type and year
- Empty titles, bodies and dates
- Images that return errors
- Links that still point to the old domain
- Old URLs that do not redirect once to a live page

**Human checks**

- Ten or more items from each type
- The top pages by traffic and enquiries
- Mobile layout, tables and embedded media
- One complete editing task by each kind of user

For launch, freeze publishing briefly, run the import once more for recent changes, switch the site, and test redirects and forms on the live domain. Keep the old system untouched until everyone has signed off. Agree beforehand who can decide to roll back and what would trigger it.

## What makes this harder than expected

**Content with layout baked in.** If editors built pages from raw HTML, you may need to rebuild the most important ones by hand.

**Hidden features.** A "simple page" sometimes turns out to have a price calculation behind it.

**Redesigning at the same time.** It can be done, but every traffic change afterwards has several possible causes.

**No decision maker.** Developers cannot decide whether a 2016 press release matters.

## FAQs

**How long does it take?**
A small, tidy site can take a few weeks. Several content types, integrations or languages push it to months. Test one sample import before you commit to a date.

**Can I do it without a developer?**
If you can get a clean CSV and the site is simple, an import plugin may be enough. Relationships, unusual URLs and integrations usually need development.

**Will WordPress improve my rankings?**
Not automatically. It gives you control over titles, redirects and structured data. Results depend on how you use them.

**Can we keep the old CMS for part of the site?**
Yes. Some companies move the marketing content to WordPress and leave a customer application where it is.

## Next step

Ask whoever runs your CMS one question today: "Can we have a full export, including images and IDs?" The answer will shape the project more than any design choice.

If you want a second opinion, our team handles [custom CMS to WordPress migration](https://agiledigitaledge.com/services/custom-cms-to-wordpress-migration) and can review an export sample. You may also find these useful: [what CMS migration costs](https://blog.agiledigitaledge.com/cms-migration-cost/), [how to choose a CMS migration company](https://blog.agiledigitaledge.com/choose-cms-migration-company/) and the [website migration SEO checklist](https://blog.agiledigitaledge.com/website-migration-seo-checklist/).
