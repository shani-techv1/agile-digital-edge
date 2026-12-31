---
title: "10 Common CMS Migration Mistakes and How to Avoid Them"
slug: cms-migration-mistakes
seoTitle: "10 Common CMS Migration Mistakes and How to Avoid Them"
metaDescription: "Missing redirects, untested forms, lost metadata and late decisions: ten CMS migration mistakes, how to spot each one early and what to do instead."
category: CMS Migration
primaryKeyword: cms migration mistakes
secondaryKeywords: [cms migration problems, website migration mistakes, cms migration risks]
featuredImage: "Road map illustration with ten small warning markers between an old and a new website, first three highlighted."
imageAlt: "Ten warning points on the route between an old CMS and a new one"
h1: "10 Common CMS Migration Mistakes and How to Avoid Them"
canonical: https://blog.agiledigitaledge.com/cms-migration-mistakes/
status: draft ready for review
author: Agile Digital Edge
schemaType: BlogPosting
serviceLinks:
  - https://agiledigitaledge.com/services/cms-migration
relatedArticles:
  - https://blog.agiledigitaledge.com/website-migration-seo-checklist/
  - https://blog.agiledigitaledge.com/cms-migration-cost/
  - https://blog.agiledigitaledge.com/choose-cms-migration-company/
references:
  - https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
---

Most failed migrations do not fail because of the new platform. They fail because someone assumed a detail was handled. The form was "obviously" included. The old PDFs were "probably" not important.

Here are ten mistakes worth looking for, with an early sign and a fix for each.

**Short answer:** The most common CMS migration mistakes are starting without a content inventory, treating redirects as a final task, importing without a trial run, failing to test forms end to end, dropping metadata, and launching with no rollback plan. Almost all of them can be prevented by making decisions in writing before development begins.

## 1. Choosing the platform before listing the needs

A team sees a good demo and signs. Later it learns that the approval process its legal department requires costs extra or does not exist.

**Early sign:** Meetings discuss features of the product, not tasks of your editors.

**Do this instead:** Write down eight to ten real tasks, such as "publish a page in two languages with approval". Ask to see each one performed.

## 2. Migrating everything

Old pages feel free to keep. They are not. Each has to be mapped, imported, checked and maintained.

**Early sign:** The scope says "all existing content".

**Do this instead:** Sort pages by traffic, links, enquiries and legal need. Keep, merge, update or retire each group. Someone from the business should sign the list.

## 3. Leaving redirects until the end

When the redirect map is made in launch week, it covers the menu pages and misses the rest.

**Early sign:** Nobody can show you the draft map halfway through the project.

**Do this instead:** Build the map alongside the new structure. Combine addresses from a crawl, analytics, Search Console, sitemaps and older redirects. Google recommends [sending each URL directly to its new location](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) and keeping redirects for at least a year.

## 4. Sending removed pages to the homepage

It looks tidy in a report. The visitor who wanted a size guide lands on a slogan, and search engines may treat the redirect as a missing page anyway.

**Early sign:** A rule that catches "everything else".

**Do this instead:** Redirect to a close match. If none exists, return a 404 or 410 with a helpful page.

## 5. Running the import once

A single large import on the last weekend is a gamble. Encoding errors, missing images and duplicate posts all appear together.

**Early sign:** The import is one line in the project plan.

**Do this instead:** Import 20 difficult items in the first few weeks. Fix the script and repeat. The final run should be boring.

## 6. Copying old HTML into the new system

The pages look right on launch day. Three months later an editor tries to change a table and the layout collapses.

**Early sign:** New pages contain inline styles, empty tags and old class names.

**Do this instead:** Clean the content during import. Turn repeated patterns into proper fields or blocks. Accept that a few complicated pages should be rebuilt by hand.

## 7. Testing the thank-you page and not the lead

A form shows a success message, but the CRM rejected the record because a field name changed.

**Early sign:** The test plan says "forms work".

**Do this instead:** For every form, submit a test and find it at the other end. Check the owner, source, consent and notification email. Repeat on the live site.

| Form test | Pass means |
| --- | --- |
| Valid submission | Record appears with the correct values |
| Missing field | Clear message, nothing sent |
| Consent unticked | Stored correctly, no marketing email |
| Duplicate contact | Existing record updated or flagged as agreed |
| CRM unavailable | Enquiry is saved or someone is alerted |

## 8. Losing the invisible details

Titles, descriptions, canonicals, alt text, structured data and language tags are easy to forget because nobody sees them on the page.

**Early sign:** Reviews are done only with screenshots.

**Do this instead:** Crawl the old site and the staging site, then compare them column by column. Our [migration SEO checklist](https://blog.agiledigitaledge.com/website-migration-seo-checklist/) lists what to compare.

## 9. Forgetting the people who use the system

Editors first see the new CMS a day before launch. Work slows, mistakes are made and the old system starts to look attractive.

**Early sign:** Training is planned for after launch.

**Do this instead:** Let two editors work on staging from the middle of the project. They will find missing fields and confusing labels while these are still easy to change.

## 10. Launching without a way back

If something serious fails and nobody knows who can reverse the launch, the team argues while customers wait.

**Early sign:** The question "what if it goes wrong?" is answered with "it won't".

**Do this instead:** Agree in advance:

- which problems trigger a rollback, for example checkout failure or broken login
- who decides, by name
- how long you will try to fix the problem first
- how content or orders created in between will be recovered

## Which ones deserve attention first?

If time is short, start with the mistakes that are hard to repair later.

| Mistake | Hard to repair after launch? | Priority |
| --- | --- | --- |
| No URL inventory or redirects | Yes, trust and traffic are already affected | High |
| Untested forms | Yes, lost leads cannot be recovered | High |
| No backup or rollback | Yes | High |
| Messy content | Partly | Medium |
| Late training | Partly | Medium |
| Too much old content | Yes, but slowly | Medium |

## If you are already in trouble

Do not start by redesigning anything. Work through this order:

1. Confirm forms, checkout and logins are working.
2. Check that robots.txt and noindex settings are correct.
3. List old URLs that now return errors, sorted by past visits or links.
4. Add direct redirects for the important ones.
5. Compare the content of pages that lost the most traffic with their old versions.

Archived crawls, backups and Search Console history can help you rebuild a list of old addresses even if nobody kept one.

## FAQs

**Which mistake affects SEO the most?**
Usually URLs that change without good redirects, followed by the removal of content that answered searches.

**How long should we monitor a new site?**
Closely for the first few weeks, then at regular points for several months. Large sites take longer to be recrawled.

**Is it a mistake to redesign during a migration?**
Not always. It adds risk and makes problems harder to trace. Keep content and URLs stable if you do both.

## One useful action today

Open your project plan and search for the words "redirect", "form", "rollback" and "training". If any is missing, you have found your next task.

For an outside review, see our [CMS migration service](https://agiledigitaledge.com/services/cms-migration). You can also read [what drives the cost](https://blog.agiledigitaledge.com/cms-migration-cost/) and [how to choose a migration company](https://blog.agiledigitaledge.com/choose-cms-migration-company/).
