---
title: "Ecommerce Website Maintenance Checklist"
slug: ecommerce-website-maintenance-checklist
seoTitle: "Ecommerce Website Maintenance Checklist by Frequency"
metaDescription: "Daily, weekly, monthly and quarterly ecommerce maintenance tasks for Shopify and WooCommerce, with checkout tests, owners and an incident plan."
category: Ecommerce Development
primaryKeyword: ecommerce website maintenance checklist
secondaryKeywords: [woocommerce maintenance checklist, shopify store maintenance, online store maintenance]
featuredImage: "Shop counter seen from above with a clipboard, payment terminal, parcel and calendar markers for day, week and month."
imageAlt: "Ecommerce maintenance tasks arranged by day, week and month"
h1: "Ecommerce Website Maintenance Checklist"
canonical: https://blog.agiledigitaledge.com/ecommerce-website-maintenance-checklist/
status: draft ready for review
author: Agile Digital Edge
schemaType: BlogPosting
serviceLinks:
  - https://agiledigitaledge.com/services/website-maintenance
  - https://agiledigitaledge.com/free-ecommerce-audit
relatedArticles:
  - https://blog.agiledigitaledge.com/shopify-vs-woocommerce/
references:
  - https://web.dev/articles/vitals
---

A store can be online and still be broken. The homepage loads, the uptime report says 100 percent, and customers in one country cannot pay. The first sign is a quiet sales report on Monday.

Good maintenance checks what customers do, not only whether the server answers.

**Short answer:** Maintain an ecommerce website by checking orders and errors daily, testing purchase paths weekly, updating software and reviewing speed monthly, and testing backups, access and recovery every quarter. Give each task an owner. Shopify handles its own platform updates, while WooCommerce stores also need WordPress, plugin and hosting maintenance.

## Daily: is the store taking money?

- [ ] Compare order numbers with a normal day
- [ ] Look for a rise in failed payments
- [ ] Check that orders reach the warehouse or fulfilment system
- [ ] Review error and uptime alerts
- [ ] Read customer messages that mention a website problem
- [ ] Confirm that the latest backup finished, if you manage hosting

This can take ten minutes with alerts in place. A useful alert is "no orders for three hours during the day", with the time adjusted to your sales volume.

## Weekly: can a customer finish?

- [ ] Search for a product and use two filters
- [ ] Add it to the cart on a phone
- [ ] Apply a valid and an expired discount code
- [ ] Check delivery prices for a main region
- [ ] Go through checkout in test mode, or place and refund a small real order where appropriate
- [ ] Open the confirmation email
- [ ] Submit the contact and returns forms
- [ ] Look for best-selling products that are out of stock or missing an image

Use a different device or browser each week. Problems often hide in the one your team does not own.

## Monthly: updates, speed and data

- [ ] Update software on staging first, then on the live store
- [ ] Test checkout, accounts, search and email after updates
- [ ] Remove unused apps, plugins and scripts
- [ ] Compare loading speed for home, category, product and cart pages
- [ ] Repair broken links and unnecessary redirects
- [ ] Check Search Console for errors and unusual drops
- [ ] Compare orders in analytics with orders in the store
- [ ] Review slow-moving, expired and discontinued products
- [ ] Check consent settings and marketing tags

Your analytics figure will rarely match store orders exactly because of consent choices, blockers and returns. Watch for a change in the difference.

For speed, Google's [Core Web Vitals](https://web.dev/articles/vitals) recommend that at least 75 percent of visits see a Largest Contentful Paint within 2.5 seconds, an Interaction to Next Paint of 200 milliseconds or less and a Cumulative Layout Shift of 0.1 or less. Field data from real visitors is more useful than a single laboratory score.

## Quarterly: could you recover?

- [ ] Restore a backup to a separate environment
- [ ] Remove accounts of former staff and suppliers
- [ ] Check two-factor login for administrators
- [ ] Review app permissions and API keys
- [ ] Test tax and delivery rules against current requirements
- [ ] Check domain, certificate, license and card expiry dates
- [ ] Test the store with a keyboard and a screen reader
- [ ] Read return, delivery and privacy pages for outdated details

A backup is a hope until someone restores it. Note how long the restore takes and which data is missing. On Shopify, find out what you can export yourself. Theme files, product data and app settings may need separate copies.

## Before a busy season

Start six to eight weeks ahead.

- [ ] Fix known checkout and mobile problems first
- [ ] Test promotions together, not one by one
- [ ] Ask hosting and app suppliers about limits and support hours
- [ ] Run a load test on a WooCommerce or custom store, with your host's agreement
- [ ] Confirm stock updates at higher order volumes
- [ ] Prepare messages for delays and outages
- [ ] Set a date after which only urgent changes are allowed

Do not install a new popup, review app and payment method on the Thursday before Black Friday.

## What differs by platform

| Task | Shopify | WooCommerce |
| --- | --- | --- |
| Server and platform updates | Shopify | You or your provider |
| Theme and app checks | You | You |
| Plugin compatibility | Not applicable | You |
| Database care | Shopify | You or your provider |
| Full-site backup | Limited, plan exports or an app | You or your provider |
| Checkout testing | You | You |
| Product data and tracking | You | You |

If you are still comparing them, read [Shopify vs WooCommerce](https://blog.agiledigitaledge.com/shopify-vs-woocommerce/).

## Give every task a name

"The agency checks that" and "I thought marketing did" are how a broken form survives for a month. Use a short ownership table.

| Area | Owner | Backup person | Evidence |
| --- | --- | --- | --- |
| Checkout test | Store manager | Customer service lead | Dated order number |
| Updates | Maintenance provider | Developer | Change log |
| Product data | Merchandising | Store manager | Monthly report |
| Tracking | Marketing | Analyst | Comparison sheet |
| Access review | Operations | Director | User list |

## When something breaks

Decide this before the incident:

1. **Who is called first?** Include evenings and weekends.
2. **What counts as urgent?** Failed checkout, exposed data and a store that is offline should qualify.
3. **What changed recently?** Keep a log of updates, app installs and campaigns.
4. **Can you undo it?** Know how to restore a theme, plugin or version.
5. **Who informs customers?** Use short, accurate messages.
6. **What do you learn?** Add one check that would have found the problem sooner.

If personal information may be involved, contact your legal or privacy adviser at once. Reporting deadlines can be short.

## FAQs

**How much time does maintenance take?**
A simple Shopify store may need a few hours a month. A WooCommerce store with many plugins and integrations needs more. Record your time for two months to set a budget.

**Can updates be automatic?**
Some can. Updates that affect payments, checkout or major plugins should be tested first.

**Is maintenance the same as new development?**
No. Maintenance keeps current functions working. New pages and features should be planned separately, or they will push out the checks.

**What should we check first in an unfamiliar store?**
Admin access, backups, the last successful order, update status, installed apps and who owns the domain.

## Start with checkout

Open your store on a phone and try to buy something now. Write down each point where you hesitate. That gives you the first task on the list.

If you want a team to do this regularly, see our [website maintenance service](https://agiledigitaledge.com/services/website-maintenance). For a wider look at the store, request a [free ecommerce audit](https://agiledigitaledge.com/free-ecommerce-audit).
