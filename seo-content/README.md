# Blog content

The blog runs on WordPress at blog.agiledigitaledge.com. Nothing here is published automatically.

- `blog/`: 24 new articles
- `existing-posts/`: replacements for two live posts. Keep the same URLs
- `ai-project-rescue/`: 15 new articles that support the AI Project Rescue service

Check everything with `npm run content:check`.

## Publish one article

1. Create a post and paste the text below the second `---`. The title goes in the title field, so the body starts at the first paragraph.
2. Set the slug, SEO title and meta description from the top of the file. Yoast has fields for all three.
3. Create the featured image from the brief and add the alt text. Use 1200 × 630 pixels.
4. Choose a named author who has reviewed the article.
5. Leave structured data to Yoast. It already adds article markup, and a second block would duplicate it.
6. Open the post, check its tables on a phone and test each link.
7. In `data/blog-posts.js`, change `live: false` to `live: true` for that slug, then deploy. Related service pages will start linking to it.

Articles link to each other. Publish each group below together so that no link leads to a missing page. Where an article links to one in a later group, add that link when the later article is live.

## Order

| Group | Articles | Why |
| --- | --- | --- |
| 1 | Both replacements, then the six migration articles | The migration topic already receives the most impressions |
| 2 | White-label partner, Australian agencies, in-house comparison, scaling, dedicated team, India costs, choosing a company | Supports partnership enquiries |
| 3 | Four ecommerce articles | Supports Shopify, WooCommerce and maintenance pages |
| 4 | Four AI articles | Supports automation and chatbot pages |
| 5 | AI Project Rescue: start with the six listed below, then the other nine | Supports the new service. Deploy the main website first |
| 6 | App cost, Flutter comparison, Next.js comparison | Supports development pages |

Start the AI Project Rescue group with: built-app-with-ai-what-next, when-to-hire-developer-for-ai-project, can-developer-fix-ai-generated-code, ai-app-works-locally-fails-after-deployment, common-problems-ai-generated-websites-apps and lovable-app-stuck-what-to-check. Three articles in the group also link to articles in other groups (ai-automation-examples-small-business, mobile-app-development-cost, nextjs-vs-wordpress-business-websites). Remove those links until the targets are live.

Links that contain `#explain&project=...` open the enquiry form with answers filled in. Keep them exactly as written.

## Replacements for live posts

Deploy the main website first, because the new text links to service pages that are not live yet.

- Paste over the old text and keep the URL and original publish date. The modified date will update.
- Remove the FAQ code block at the end of the old "migrate to WordPress" post. Its questions no longer match.
- Use a WordPress revision to go back if needed.

## Link edits for the other seven live posts

Add one sentence at a natural point in each post.

| Post | Suggested sentence | Link |
| --- | --- | --- |
| how-to-optimize-a-wordpress-website-for-seo-and-ai-search-in-2026 | "If you want help applying these changes, see our AEO and GEO services." | https://agiledigitaledge.com/services/aeo-geo |
| wordpress-seo-checklist | "A technical SEO review can find the problems a checklist misses." | https://agiledigitaledge.com/services/technical-seo |
| why-is-your-wordpress-website-slow | "Regular website maintenance keeps these problems from returning." | https://agiledigitaledge.com/services/website-maintenance |
| wordpress-website-development-in-2026-a-complete-guide-for-businesses | Change the link on "WordPress development" to the new page. | https://agiledigitaledge.com/services/wordpress-development |
| shopify-vs-shopify-plus-which-is-better-for-quantity-based-discounts | "Unusual pricing rules may need a custom Shopify app." | https://agiledigitaledge.com/services/shopify-app |
| why-shopify-is-one-of-the-best-platform | "Read about our Shopify development service." | https://agiledigitaledge.com/services/shopify-development |
| wordpress-website-development-in-2026-a-complete-guide-for-businesses | "If you already started a site with an AI tool, a developer can finish it." | https://agiledigitaledge.com/ai-project-rescue/website-completion |
| ai-and-human-creativity-how-they-can-work-together | "When AI takes a project most of the way, people can finish it." | https://agiledigitaledge.com/ai-project-rescue |
| ai-and-human-creativity-how-they-can-work-together | "The same balance applies to AI automation at work." | https://agiledigitaledge.com/services/ai-automation |

## Quick win before the full replacement

The live CMS migration post has 1,485 impressions, one click and an average position of 32. Its search title does not include "CMS migration". Change it to:

`CMS Migration Guide: Plan, SEO, Steps and Checklist`

## Dates to check again

Published prices, fees and platform rules were checked on 30 December 2026. Check them again if you publish more than three months later, especially Shopify fees, app store fees, vendor rate examples and UK employer rates.
