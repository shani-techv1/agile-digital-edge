# AI search optimisation

In the Search Console generative AI report for the same period, the homepage had 70 impressions, the CMS migration post 40 and the WordPress migration post 13. The homepage received two clicks and the audit page one.

Nobody can guarantee a mention in ChatGPT, Gemini, Perplexity or Google's AI features. This work makes pages easier to understand, quote and verify.

## What was done

| Area | Change |
| --- | --- |
| Company facts | One consistent description, location, services and contact details, stored in `data/company.js` |
| Direct answers | Service and market pages open with a question and a short answer. Articles have a 40 to 80 word summary |
| Useful structure | Tables, numbered steps, checklists and vendor questions where they help a reader |
| Sources | Articles cite official documents. Vendor price figures are labelled as marketing figures |
| Structured data | Organization, WebSite, Service, Breadcrumb, Article where relevant, and FAQ only for visible questions |
| Dates | Service pages carry a real update date |
| Access | Main content is in the HTML response and does not need JavaScript |
| `/llms.txt` | A plain list of important pages |

Google says [no special files or markup are needed](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) for its AI features. `/llms.txt` is an optional convenience for other tools and should not be expected to change Google results. FAQ rich results are no longer shown by Google, so FAQ markup is there for clarity only.

There is no hidden text and no instruction aimed at AI systems.

## Crawler access

The existing permission was kept: all crawlers may read public pages. Only `/api/` and `/admin` are blocked, with an exception for public images.

| Crawler | Purpose | Now |
| --- | --- | --- |
| Googlebot | Google Search, including AI features | Allowed |
| Google-Extended | Gemini training and grounding. It does not affect Search | Allowed |
| OAI-SearchBot | ChatGPT search | Allowed |
| GPTBot | OpenAI training | Allowed |
| PerplexityBot | Perplexity search | Allowed |

Sources: [Google crawlers](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers), [OpenAI crawlers](https://developers.openai.com/api/docs/bots), [Perplexity crawlers](https://docs.perplexity.ai/guides/bots).

**Your decision:** to stay in AI search but refuse training, block only `GPTBot` and `Google-Extended` in `app/robots.js`. This was not changed because it is a business choice. Check that the hosting firewall does not block search crawlers. The live site returned 403 to an automated Lighthouse test.

## Questions covered

| Question | Page |
| --- | --- |
| How do I choose an expert to migrate a custom CMS to WordPress? | Custom CMS to WordPress service page and the replacement blog post |
| How do I migrate forms and integrations when changing CMS? | Replacement CMS migration post |
| Can I improve a site without changing CMS? | Replacement CMS migration post |
| Which platform suits a large media site? | Large content website article |
| How much do SMO packages cost? | SMO packages page |
| Can an Australian agency outsource development to India? | Australia page |

## Monthly check

1. Open the generative AI report in Search Console and record impressions, clicks and pages.
2. Ask the questions above in the main AI tools from a signed-out session. Record whether the company is mentioned, what is said and which source is linked.
3. Correct wrong facts on our own pages first, then on profiles we control.

Answers change between users and days, so look at the trend over several months.
