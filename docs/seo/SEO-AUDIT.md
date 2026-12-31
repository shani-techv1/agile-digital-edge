# SEO audit

Date: 30 December 2026. Scope: this repository, the live website, the live blog and three Search Console exports. An earlier technical audit from October is in [technical-seo-audit.md](../technical-seo-audit.md).

## Main finding

The site has enough impressions to work with but ranks too low to earn clicks. From 29 September to 28 December 2026 it received 5,909 impressions and 55 clicks. Of those clicks, 27 came from people searching for "agile digital edge".

Two topics show real non-brand demand: CMS migration and SMO packages. There was no commercial page about migration, and the blog posts about it did not link to the main site.

## Search Console data

| Country | Impressions | Clicks | Average position |
| --- | --- | --- | --- |
| United States | 3,114 | 2 | 35.4 |
| India | 631 | 45 | 10.3 |
| United Kingdom | 592 | 0 | 39.5 |
| Australia | 321 | 0 | 37.2 |
| Canada | 41 | 2 | 14.7 |

| Page | Impressions | Clicks | Average position |
| --- | --- | --- | --- |
| Blog: CMS migration | 1,485 | 1 | 32.0 |
| Homepage | 896 | 40 | 10.9 |
| SMO packages | 679 | 1 | 23.7 |
| Mobile app development | 566 | 1 | 61.1 |
| Blog: WordPress SEO and AI search | 437 | 0 | 47.2 |
| Blog: migrate to WordPress | 323 | 2 | 25.0 |
| SEO packages | 210 | 0 | 34.1 |
| PPC packages | 208 | 0 | 32.3 |

Queries such as "agile seo" and "agile mobile development" are often about the agile method, not this company. Their impressions should not be counted as demand for our services.

## Issues and status

| # | Issue | Severity | Status |
| --- | --- | --- | --- |
| 1 | No commercial pages for migration, white-label WordPress, dedicated developers, offshore work, AI, maintenance or individual platforms | High | Fixed, 20 service pages created |
| 2 | Service pages were short and similar | High | Fixed, 10 rewritten |
| 3 | Seven of nine live blog posts have no link to the main site | High | Text ready in seo-content, needs WordPress access |
| 4 | The blog's CMS migration post omits its main phrase from the search title | High | New title ready, needs WordPress access |
| 5 | Company location was unclear: New York appeared like an office | High | Fixed. Noida is the location and New York is labelled as a mailing address |
| 6 | Case studies used changed names without saying so | High | Fixed, labelled on the list and on each page |
| 7 | Logo file was 320 KB on every page | High | Fixed, now a small WebP file |
| 8 | Two project images were 5.7 MB and 6.3 MB | Medium | Fixed, both under 1 MB before optimization |
| 9 | Important text on some pages appeared only after JavaScript ran | Medium | Fixed on the homepage, services, packages and white-label page |
| 10 | Contact form had no visible labels and few project questions | Medium | Fixed |
| 11 | Links with `?plan=` created extra contact URLs in search | Medium | New links use a hash. Old links still work |
| 12 | Package pages did not explain differences, exclusions or total cost | Medium | Fixed, prices unchanged |
| 13 | Structured data was not connected by stable IDs | Medium | Fixed |
| 14 | Some analytics events were missing, and parameters were not restricted | Medium | Fixed with a list of allowed parameters |
| 15 | No tests or content checks | Medium | Fixed: 15 unit tests, site crawler and article checker |
| 16 | ESLint cannot run | Low | Existed before. Its TypeScript plugin does not support the installed TypeScript 7 |
| 17 | The Plus Jakarta font is configured but never shown | Low | Existed before. See the implementation summary |
| 18 | `/solutions` and `/industries` have no published content | Low | Already set to noindex until content exists. No change |
| 19 | The audit form lost the enquiry when the CMS was unavailable | High | Fixed. It now falls back to email, like the other forms |

## Limits of this audit

- The CMS database was not available. Case studies, landing pages and CMS settings could not be tested with real content.
- Search Console hides rare queries, so query totals are lower than page totals.
- No paid keyword tool was used. The keyword file says "No data" where Search Console has none.
- The live site refused automated Lighthouse tests, so there is no before-and-after score for production.
