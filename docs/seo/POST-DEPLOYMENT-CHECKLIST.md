# Deployment and follow-up checklist

## Before deployment

- [ ] Finish the [content review](SEO-CONTENT-REVIEW.md)
- [ ] Save a copy of the current production build and database
- [ ] Test on staging with the real CMS and environment settings
- [ ] Set `NEXT_PUBLIC_GA_MEASUREMENT_ID`, the SMTP settings and the Payload settings on the host
- [ ] In the CMS, check the address in site settings and the "name changed" box on the five case studies
- [ ] Run `npm test`, `npm run content:check`, `npx tsc --noEmit` and `npm run build`
- [ ] Check the packages, contact form and mobile menu on a real phone

## Launch day

- [ ] Open the homepage, one service page, each package page and one case study
- [ ] Send a test through each form and confirm the email and CMS record arrive
- [ ] An unknown address such as `/no-such-page` returns 404, not 500. This depends on the CMS connection
- [ ] `/robots.txt` allows public pages, and `/sitemap.xml` opens
- [ ] `https://www.agiledigitaledge.com` redirects once to the main address
- [ ] Old `/success-stories` addresses redirect to case studies
- [ ] Run `node scripts/seo-check.mjs https://agiledigitaledge.com`. If the host blocks it, run it on staging
- [ ] Check three pages in the [Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Submit the sitemap in Search Console
- [ ] Request indexing for CMS migration, custom CMS to WordPress, white label, the three market pages and SMO packages

## Analytics

- [ ] See events in GA4 DebugView
- [ ] Mark only `generate_lead` as a key event. Other form events describe the same enquiry
- [ ] Create custom dimensions for `service_name`, `cta_location`, `form_type` and `landing_page_category`
- [ ] Exclude internal visits
- [ ] Confirm that no names, emails, phone numbers or messages appear in event data

| Event | When it is sent |
| --- | --- |
| `contact_form_start` | A visitor enters the form |
| `contact_form_error` | Validation or sending fails. Field names only |
| `generate_lead` and `contact_form_success` | The server confirms the enquiry |
| `agency_partnership_enquiry`, `free_audit_request` | Same moment, for those two forms |
| `phone_click`, `email_click`, `whatsapp_click` | A contact link is clicked. WhatsApp fires only if you add such a link |
| `service_cta_click`, `request_quote_click` | A main button is clicked |
| `book_consultation_click` | "Discuss Your Project" is clicked. It opens the contact form, because no booking link was supplied |
| `portfolio_view`, `case_study_view` | Work or a case study is opened |

## Blog

- [ ] Change the CMS migration search title
- [ ] Publish the first article group using [the guide](../../seo-content/README.md)
- [ ] Add links to the other seven live posts
- [ ] Set `live: true` for published articles and deploy again

## Follow-up

**Week 1:** Check server errors, 404s, form delivery and indexing every day.

**Weeks 2 to 4:** Look at new pages in the indexing report. Fix pages marked "crawled, currently not indexed" by improving content and links, not by requesting indexing repeatedly.

**Monthly:** Record the figures in the [measurement framework](SEO-IMPLEMENTATION-SUMMARY.md#measurement).

**After 28 days or more:** Check field Core Web Vitals in Search Console. Targets are LCP within 2.5 seconds, INP within 200 milliseconds and CLS up to 0.1, for 75 percent of visits. Low traffic may mean there is no field data yet.

## Rollback

1. Redeploy the saved build.
2. Leave the sitemap in place if new pages remain. Otherwise restore the previous one.
3. If only one page is wrong, fix or remove that page. Do not redirect it to the homepage.
4. Restore blog posts from WordPress revisions.

No database migration is needed. One optional checkbox was added to case studies.
