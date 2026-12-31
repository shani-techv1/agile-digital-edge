# Internal linking

Distinct links inside page content, excluding the header and footer, went from 115 on 34 built pages to 458 on 57.

## Structure

```
Home
├── Services hub
│   ├── Agency partnerships → white label, white-label WordPress, offshore, dedicated developers
│   ├── Web development → Next.js, React, WordPress, product engineering
│   ├── Ecommerce → Shopify, Shopify apps, WooCommerce, BigCommerce
│   ├── Migration and support → CMS, custom CMS, migration SEO, enterprise, maintenance, cloud
│   ├── Mobile → Flutter, React Native
│   ├── AI → automation, chatbots
│   ├── Digital marketing → SEO, technical SEO, AEO and GEO, social media
│   └── Design and content → UI/UX, content, brand strategy
├── White label → Australia, US, UK
├── Packages → SMO, SEO, PPC, web
└── Proof and company → case studies, work, products, about, audit, contact
```

## Rules

1. Every service page links to related services, set in its `related` list.
2. Every service page links to published articles, set in its `articles` list. An article appears only when `live` is true in `data/blog-posts.js`.
3. Each article links to at least one service and one related article.
4. Use link text that names the destination. Avoid "click here".
5. Contact links carry the service in a hash, for example `/contact#service=cms-migration`. This fills in the form without creating a new URL.

## Which page should receive the link

| Topic | Main page | Supporting articles |
| --- | --- | --- |
| CMS migration in general | /services/cms-migration | cms-migration, cms-migration-cost, cms-migration-mistakes, choose-cms-migration-company |
| Custom CMS to WordPress | /services/custom-cms-to-wordpress-migration | migrate-custom-cms-to-wordpress, migrate-to-wordpress-from-another-cms |
| Migration SEO | /services/website-migration-seo | website-migration-seo-checklist |
| Large sites | /services/enterprise-cms-migration | migrate-large-content-website-to-wordpress |
| White label | /white-label-software-developer | choose-white-label-development-partner-india, white-label-vs-in-house-development, scale-digital-agency-without-hiring-developers |
| Australian agencies | /white-label-development-australia | outsource-web-development-australian-agencies |
| Offshore | /services/offshore-software-development | offshore-development-costs-india-us-businesses, choose-software-development-company-india |
| Dedicated teams | /services/hire-dedicated-developers | dedicated-team-vs-project-based-outsourcing |
| Shopify apps | /services/shopify-app | custom-shopify-app-development-cost, when-shopify-store-needs-custom-app |
| Platform choice | /services/shopify-development and /services/woocommerce-development | shopify-vs-woocommerce |
| Maintenance | /services/website-maintenance | ecommerce-website-maintenance-checklist |
| AI | /services/ai-automation and /services/ai-chatbot-development | the four AI articles |
| Mobile | /services/mobile-app-development | mobile-app-development-cost, flutter-vs-react-native-startups |
| Web | /services/nextjs-development and /services/wordpress-development | nextjs-vs-wordpress-business-websites |

## How overlap is avoided

Service pages answer "who can do this for us?" Articles answer "how does it work, what does it cost, and how do we choose?" If an article begins to rank for a service query, strengthen its link to the service page before changing either page.

## Remaining work

- Add the seven link edits listed in [seo-content/README.md](../../seo-content/README.md) to live blog posts.
- Set the blog menu as described in [publish-qa.md](../publish-qa.md).
- `/terms-and-conditions` is linked only from the footer, which is normal for a legal page.

Run `npm run seo:check -- http://localhost:3000` against a local production build to find broken links and pages with no links.
