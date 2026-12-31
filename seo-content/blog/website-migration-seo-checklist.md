---
title: "Website Migration SEO Checklist: Before, During and After Launch"
slug: website-migration-seo-checklist
seoTitle: "Website Migration SEO Checklist for CMS and Domain Moves"
metaDescription: "A practical website migration SEO checklist: baseline, URL mapping, redirects, staging tests, launch-day checks and what to watch in the weeks after."
category: CMS Migration
primaryKeyword: website migration seo checklist
secondaryKeywords: [cms migration checklist, seo migration plan, website migration checklist]
featuredImage: "Three-column checklist titled Before, Launch and After, with a simple redirect arrow between two browser windows."
imageAlt: "Website migration SEO checklist in three stages"
h1: "Website Migration SEO Checklist: Before, During and After Launch"
canonical: https://blog.agiledigitaledge.com/website-migration-seo-checklist/
status: draft ready for review
author: Agile Digital Edge
schemaType: BlogPosting
serviceLinks:
  - https://agiledigitaledge.com/services/website-migration-seo
relatedArticles:
  - https://blog.agiledigitaledge.com/cms-migration-mistakes/
  - https://blog.agiledigitaledge.com/migrate-custom-cms-to-wordpress/
references:
  - https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
---

Traffic lost in a migration is usually lost quietly. A template drops its canonical tag, 300 old addresses return errors, or staging instructions reach the live site. Nobody notices for two weeks.

This checklist is arranged by when each task has to happen, because a correct redirect map delivered after launch is a repair job.

**Short answer:** Before a migration, record current performance and list every URL. Map each one to keep, redirect, merge or retire. On staging, compare titles, content, links and structured data with the old site. On launch day, remove crawl blocks, test redirects and submit the new sitemap. Then check errors and landing pages daily until things settle.

## First, know what kind of move it is

| Change | URLs change? | Main risk |
| --- | --- | --- |
| New hosting | No | Downtime, blocked crawlers |
| New CMS, same addresses | No | Lost metadata and content |
| New CMS, new addresses | Yes | Missing or poor redirects |
| Redesign | Sometimes | Removed text and links |
| New domain | All of them | Everything above, plus brand signals |

Combining several of these is sometimes unavoidable. If you have a choice, separate them. When traffic moves, you will have fewer suspects.

## Before development starts

**Record a baseline**

- [ ] Export 12 months of pages and queries from Search Console, where available
- [ ] Export landing pages and conversions from analytics
- [ ] Save a full crawl of the current site
- [ ] List pages with links from other websites
- [ ] Note seasonal peaks, so you do not compare December with July

**List every URL**

- [ ] Crawl results
- [ ] XML sitemaps
- [ ] Search Console and analytics pages
- [ ] Server logs, if you can get them
- [ ] Existing redirects
- [ ] PDFs and images that receive visits

**Decide what happens to each one**

Here is a simple format:

| Old URL | Decision | New URL | Reason |
| --- | --- | --- | --- |
| /services/web.html | Redirect | /services/web-development | Same topic, cleaner address |
| /blog/seo-tips-2015 | Merge | /blog/seo-guide | Content combined |
| /offers/easter-2018 | Retire (410) | None | Expired, no links or visits |
| /about | Keep | /about | No change |

- [ ] Every page with traffic, links or enquiries has a decision
- [ ] No unrelated pages are sent to the homepage
- [ ] Someone in the business has approved removals

## While the new site is being built

**Protect staging**

- [ ] Use a password. A robots.txt rule alone does not guarantee that pages stay out of search
- [ ] Record every staging-only setting that must be removed at launch

**Compare old and new templates**

- [ ] Title and meta description carried over, or improved on purpose
- [ ] One clear H1 and a logical heading order
- [ ] Main content present in the HTML response
- [ ] Self-referencing canonical that uses the final domain
- [ ] Structured data that still matches the page
- [ ] Breadcrumbs and related links still in place
- [ ] Image alt text preserved
- [ ] Pagination and filters do not create endless URLs
- [ ] Language versions reference one another correctly
- [ ] A missing page returns a real 404 status

**Test the redirects**

- [ ] Each old URL reaches its destination in one hop
- [ ] Redirects are permanent (301 or 308)
- [ ] Upper and lower case, trailing slash, http and www versions behave as planned
- [ ] Query-string URLs are covered
- [ ] Old redirects now point to the newest address, with no chains

Google can follow a chain of redirects but advises going [directly to the final destination](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).

**Check speed**

- [ ] Test each main template on a mid-range phone
- [ ] Compare with the old site, not just with a target
- [ ] Remove scripts that nobody can explain

## Launch day

Choose a quiet time early in the week, with developers available.

- [ ] Final content update completed
- [ ] Staging password and noindex settings removed from the live site
- [ ] robots.txt opened in a browser and read by a person
- [ ] 50 to 100 important old URLs tested, including the top 20 by traffic
- [ ] New XML sitemap submitted
- [ ] Analytics and conversion tracking recording real visits
- [ ] Every form submitted, and each record found in its destination
- [ ] For a domain or subdomain change, Google's Change of Address tool used
- [ ] Rollback decision maker is on call

Leave the old sitemap available for a short time if URLs changed. It can help search engines discover the redirects.

## The first weeks

**Daily at first**

- [ ] Server errors and 404s, sorted by number of visits
- [ ] Form submissions and orders compared with a normal day
- [ ] Priority pages checked with URL Inspection

**Weekly**

- [ ] Clicks and impressions by page group
- [ ] New pages replacing old ones in the index
- [ ] Redirect list extended with addresses you missed
- [ ] Internal links updated so they do not pass through redirects

Google says many small and medium sites take a few weeks for most pages to move, and that larger sites take longer. Expect some fluctuation. Investigate if a drop continues to grow, or affects one template and not others.

**Later**

- [ ] Keep redirects for at least a year, and longer where they are used
- [ ] Ask important partners to update their links
- [ ] Compare results with the same season last year
- [ ] Write down what was learned

## Five warning signs

1. **"We will do redirects after launch."** By then users and crawlers have already met the errors.
2. **Word counts fell by half.** A cleaner design may have removed the text that answered the search.
3. **The new sitemap contains redirected URLs.** It should list only final, indexable pages.
4. **All traffic is compared as one number.** A gain on one page can hide a loss on another.
5. **Nobody owns the old domain renewal.** If it expires, the redirects vanish.

## FAQs

**Can a migration be done with no traffic loss?**
It happens, but nobody can guarantee it. The checklist removes avoidable causes and helps you react quickly.

**How many redirects are too many?**
Large numbers are normal for large sites. Accuracy and response time matter more than the total.

**Should I redirect images?**
Yes, if they bring visits from image search or are used by other sites.

**When can we delete the old site?**
Take it offline for the public at launch, but keep a private copy until the new one is accepted, plus a backup afterwards.

## Use it on your own project

Copy the list into your project tool and give each line a name and a date. Unowned checklist items are only good intentions.

Need help with mapping or launch checks? See our [website migration SEO service](https://agiledigitaledge.com/services/website-migration-seo). Related reading: [common CMS migration mistakes](https://blog.agiledigitaledge.com/cms-migration-mistakes/) and [moving a custom CMS to WordPress](https://blog.agiledigitaledge.com/migrate-custom-cms-to-wordpress/).
