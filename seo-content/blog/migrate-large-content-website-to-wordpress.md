---
title: "How to Migrate a Large Content Website to WordPress"
slug: migrate-large-content-website-to-wordpress
seoTitle: "How to Migrate a Large Content Website to WordPress"
metaDescription: "Plan a WordPress migration for publishers and large archives: batches, delta imports, media, redirects at scale, editorial training and safe rollback."
category: CMS Migration
primaryKeyword: migrate large website to wordpress
secondaryKeywords: [cms migration for publishers, large content migration, legacy cms to wordpress]
featuredImage: "A long shelf of archive boxes moving in labelled batches along a conveyor into a tidy digital library."
imageAlt: "Large content archive moving to WordPress in batches"
h1: "How to Migrate a Large Content Website to WordPress"
canonical: https://blog.agiledigitaledge.com/migrate-large-content-website-to-wordpress/
status: draft ready for review
author: Agile Digital Edge
schemaType: BlogPosting
serviceLinks:
  - https://agiledigitaledge.com/services/enterprise-cms-migration
relatedArticles:
  - https://blog.agiledigitaledge.com/migrate-custom-cms-to-wordpress/
  - https://blog.agiledigitaledge.com/website-migration-seo-checklist/
references:
  - https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
---

A 100-page site can be moved in a weekend and checked by one careful person. A site with 40,000 articles, eight editors on shift and fifteen years of odd decisions cannot. The method has to change.

This guide is for publishers, universities, associations and companies with large resource libraries.

**Short answer:** Migrate a large website in batches, starting with a section that is representative but not critical. Use an import that can be repeated without duplicates, and run delta imports so editors can keep publishing. Automate checks for counts, fields, media and links. Launch each batch with its own redirects and baseline, and pause if the results are not stable.

## Is WordPress suitable at this size?

Volume alone does not rule it out. WordPress can hold very large numbers of posts when hosting, caching, database indexes and search are planned for them. The questions that matter more are:

- How many people edit at the same time?
- How complicated are permissions and approvals?
- Do several brands or languages share content?
- Does the site need search across the entire archive?
- Must the same content feed an app or other channel?

If the last answer is yes, compare a headless setup. If approvals are very strict, test them in a prototype before choosing any platform.

## Decide what the archive is for

An archive has several kinds of value: search traffic, historical record, legal duty and links from other sites. Sort content into groups and give each a rule.

| Group | Example | Suggested rule |
| --- | --- | --- |
| Active | Guides updated each year | Migrate fully, check by hand |
| Useful but old | News with steady visits | Migrate, show the date clearly |
| Record only | Old announcements | Migrate in a simple template |
| Duplicate | Three versions of one story | Merge and redirect |
| No value | Expired listings, test pages | Remove with a 404 or 410 |

Ask editors to agree on rules, not on single articles. Nobody can review 40,000 items in a meeting.

## Build an import you can trust

A large import needs four features:

1. **It can be repeated.** Each new post stores the ID of the old one, so running it again updates and never duplicates.
2. **It can resume.** If it stops at item 18,200, it continues from there.
3. **It keeps a log.** Every failure records the ID and the reason.
4. **It can run on a subset.** One year, one section or one content type.

Import in this order: users and authors, categories and tags, media, articles, then the links between articles. Links have to come last, because the target may not exist yet on the first pass.

Run a timing test early. If 1,000 articles with images take two hours, you can estimate the rest and decide if the media should be moved separately.

## Handle media as its own project

Large sites often have more trouble with files than with text. Look for:

- the same image uploaded many times with different names
- originals of 20 MB used as thumbnails
- files referenced in articles but missing from the server
- photos with expired usage rights
- PDFs that rank in search and need redirects

Moving files to object storage before the content import can shorten the final launch window. Generate new sizes in advance, so the first visitors do not trigger thousands of image jobs.

## Keep publishing with delta imports

Editors cannot stop for a month. A delta import brings over only what was added or changed since the last run.

A typical sequence looks like this:

- **Weeks before:** full import to staging
- **Every week after:** delta import and checks
- **Two days before launch:** last large delta
- **Launch window:** short freeze, final delta, switch
- **After launch:** the old system becomes read-only

Edits and deletions are easy to miss. Check that the old system records a "modified" date, and find out how it marks deleted items. If it does neither, you need a comparison script.

## Launch one part at a time

A reverse proxy can send some paths to WordPress and others to the old CMS under the same domain. Visitors see one website. You could move `/guides/` first, watch it for two weeks and then continue.

Google notes that large sites may choose to [move in sections](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), which makes it easier to spot and fix problems.

A good pilot section:

- uses the common article template
- includes a few difficult items
- has enough traffic to measure
- is not the one that pays the bills

The price of this approach is running two systems for a time. Navigation, search, login and analytics must work across both. For a simple site, one well-tested switch may be less work.

## Redirects at scale

Write rules for patterns and lists for exceptions. For example, `/story/{id}/{title}` may map to `/{section}/{title}` using the stored old ID. Test rules against real URLs from server logs, including mistyped and mixed-case ones.

Do not put 40,000 redirects in a plugin that loads them all on each request. Use server rules or an indexed lookup, and measure the response time.

## Check quality without reading everything

**Automatic, for every item**

- title, date, author, section and body are present
- item counts match by year and by type
- media returns a valid response
- internal links lead to a live page in one step
- characters such as £, é and quotation marks are correct

**By people, using a sample**

- the 200 most visited pages
- 20 random items per year
- every special template
- anything the automatic checks marked as unusual

Agree an acceptable error rate before testing. "Zero errors" sounds good and leads to endless arguments about a missing image from 2009.

## Prepare the editorial team

Editors will judge the project by how long it takes to publish a story on a busy morning. Watch them do it on staging, time it and remove unnecessary fields. Write short guides for the five most common tasks. Have someone available in the newsroom or office during the first days.

## FAQs

**What is the best platform to migrate a large media site from a legacy CMS?**
It depends on your editors, integrations and technical team. WordPress is often a strong candidate because it is familiar and widely supported. Test two options with the same real tasks.

**How long does a large migration take?**
Commonly several months, sometimes longer. The decisions about archives, permissions and integrations take as much time as the import.

**Will moving thousands of URLs hurt our traffic?**
Expect movement while pages are recrawled. Keeping URLs, moving in batches and preserving content reduce the risk. No one can promise there will be no effect.

**Can several sites be moved into one WordPress installation?**
Yes, through multisite or a shared site with separate sections. Check user permissions, plugin needs and what happens if one brand is sold.

## Start with a sample

Choose 100 items from different years and try to import them. You will learn more in a week than from a month of planning meetings.

See how we approach [enterprise CMS migration](https://agiledigitaledge.com/services/enterprise-cms-migration), or continue with [custom CMS to WordPress](https://blog.agiledigitaledge.com/migrate-custom-cms-to-wordpress/) and the [migration SEO checklist](https://blog.agiledigitaledge.com/website-migration-seo-checklist/).
