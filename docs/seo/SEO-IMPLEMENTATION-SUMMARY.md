# SEO implementation summary

Date: 30 December 2026. The work is in the repository and has not been committed, deployed or published.

## Results in numbers

| Item | Count |
| --- | --- |
| Pages checked on the website | 54 in the sitemap |
| Pages created | 23: 20 services and 3 markets |
| Pages rewritten | 11: 10 services and About |
| Pages improved | 10: home, services hub, white label, 4 packages, audit, case studies, contact |
| Search descriptions improved only | 6: 4 products, privacy, terms |
| New articles | 24 |
| Replacements for live articles | 2 |
| Links inside page content | 458, up from 115 |
| Audit issues | 19 found, 14 fixed, 2 waiting for WordPress access, 2 existing issues left for your decision. Item 18 needed no change |

Lists: [pages](CONTENT-INVENTORY.csv), [keywords](KEYWORD-MAPPING.csv) and [redirects](REDIRECT-MAPPING.csv). No existing page was removed, and no new redirect was needed.

## Test results

| Check | Result |
| --- | --- |
| Production build | Passed. It logs messages about missing CMS settings because none were available locally |
| TypeScript | Passed |
| Unit tests | 15 of 15 passed |
| Site crawl | 54 pages, 54 internal links and 7 images, 0 errors. One note: terms are linked only from the footer |
| Article checker | 26 articles, 0 errors |
| Structured data | 276 blocks can be read. IDs are unique and every FAQ is visible |
| Mobile and tablet | All 54 pages checked at 390 and 820 pixels. No sideways scrolling or console errors |
| Forms | Tested with a local mail server. No real email was sent. Success appears only after the server confirms |
| Analytics | Tested with a stand-in for Google Analytics. No personal details in events |
| Keyboard | Menu, skip link and Escape work |
| Lint | 0 errors and 5 warnings with a temporary setup. The project's own `npm run lint` fails, as it did before |

### Lighthouse, local lab test on a simulated phone

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Home | 73 | 100 | 100 | 100 | 3.7 s | 0.07 |
| CMS migration | 83 | 100 | 100 | 100 | 3.2 s | 0.02 |
| SMO packages | 76 | 96 | 100 | 100 | 3.4 s | 0.02 |

These are laboratory results from one computer, with Microsoft Clarity blocked during the test. They are not field data. In matching tests, the logo and script changes cut the CMS migration page from 632 to 326 KiB and LCP from 4.4 to 3.2 seconds. LCP is still above the 2.5 second target in this test. JavaScript is the main remaining cause.

## Not finished

| Item | Reason |
| --- | --- |
| Publishing articles and editing live posts | Needs WordPress access and your approval |
| Testing CMS content, uploads and stored leads | No database or settings were available |
| Production scores | The live site refused the test tool, and changes are not deployed |
| LCP under 2.5 seconds in the lab | Needs less JavaScript in the header, animations and chat |
| Article images | Briefs are ready, images are not |
| Booking link | No link was supplied, so buttons open the contact form |

## Decisions for you

1. **Font.** The design loads Plus Jakarta Sans, but a setup error means visitors see their system font. To use it, move `jakarta.variable` from `<body>` to `<html>` in `app/(frontend)/layout.js`. This changes the look of every page, so it was left alone.
2. **AI training.** All crawlers remain allowed. See [AI search](AI-SEARCH-OPTIMISATION.md).
3. **Prices.** Two yearly prices look wrong. See the [content review](SEO-CONTENT-REVIEW.md).
4. **Cookie consent.** Get advice for UK and EU visitors.
5. **Lint.** Choose TypeScript 5.x or wait for the lint plugin to support version 7.

## Files moved or removed

Their content moved into new files: `data/services.js`, `components/services/ServiceDetail.jsx` and the `layout.js` files for About, Contact and the four package pages. Layouts were replaced by metadata in each page.

`ServiceDetail.jsx` was never committed to Git. A copy of it, and of your other uncommitted work from before this project, is in `backup-before-seo`, next to the repository folder. Keep it until you have accepted the changes.

## Risks

| Risk | How to limit it |
| --- | --- |
| Rankings move while Google reads the new pages | URLs did not change. Watch page groups for several weeks |
| 23 new pages take time to be indexed | Submit the sitemap and publish supporting articles in groups |
| Service and blog pages compete for a query | Use the page map in [internal linking](INTERNAL-LINKING.md) |
| A published commitment is wrong | Complete the content review first |
| CMS settings replace new company details | Check site settings on staging |

Rollback steps are in the [deployment checklist](POST-DEPLOYMENT-CHECKLIST.md#rollback).

## Measurement

These targets come from the brief. They are goals for the first 90 days after deployment, not a forecast or guarantee.

| Measure | Now: 29 Sep to 28 Dec 2026 | 90-day goal |
| --- | --- | --- |
| Search impressions | 5,909 | 12,000 to 18,000 |
| Search clicks | 55 | 180 to 300 |
| Click-through rate | 0.9% | 1.5% to 2% |
| Average position | 33.9 | Better than 22 |
| AI feature impressions | 143 | 300 to 500 |
| AI feature clicks | 3 | 10 to 20 |
| Clicks from US, UK, Australia and Canada | 4 | 30 to 60 |
| Qualified enquiries | Not measured before | Set after the first full month |

Report every month:

1. Clicks without the words "agile digital edge", split by migration, white label, packages and other services
2. The four priority countries, separately
3. `generate_lead` events, compared with real enquiries in the inbox or CMS
4. Enquiries by service and landing page, and how many were qualified
5. Average position by page group. The site-wide average can get worse when new pages first appear

The strongest early signs will be migration pages entering the index, the migration blog post earning more clicks, and enquiries that mention a service page. If impressions grow but clicks do not after 60 days, improve titles for queries in positions 5 to 20 first.
