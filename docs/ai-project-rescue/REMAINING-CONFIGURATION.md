# What is left to set up

## Needed before launch

| Item | Why | Where |
| --- | --- | --- |
| Email account settings | Team notifications and acknowledgements | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` |
| Database and `PAYLOAD_SECRET` | Saving enquiries | Hosting settings |
| One test enquiry on the live site | Confirms email delivery and the CMS | Use your own address |

If these already work for the contact form, no change is needed.

## Optional

### Calendar

Set `NEXT_PUBLIC_BOOKING_URL`. Steps are in [BOOKING-CONFIGURATION.md](BOOKING-CONFIGURATION.md).

### Screenshots

Uploads are off. The form works without them.

1. Create a folder outside the website on a disk that is kept between releases.
2. Make sure that only the website process can read and write it, and include it in backups.
3. Set `PRIVATE_UPLOAD_DIR` to its full path, for the build and for the running site.
4. Rebuild, send a test image and open it from the lead in the admin area.

Do not use this on Vercel or similar serverless hosting. The disk is temporary there, and Vercel limits the size of a request to about 4.5 MB. Private cloud storage would be needed instead, which means adding a Payload storage plugin.

If a proxy such as Nginx is in front of the site, allow request bodies of 16 MB for `/api/project-rescue`.

## Please confirm

1. **Privacy Policy.** One item was added to the list of collected information. Consider naming Google Calendar once booking is on, and update the effective date if your process requires it.
2. **Tools.** The page lists every tool from your brief. Remove any that the team would not accept.
3. **Commitments in the copy.** The pages say that clients approve scope and price first, and that accounts and code should be in the client's name. Check that your contracts agree.
4. **Reply time.** None is promised.

## After launch

1. Request indexing for `/ai-project-rescue` in Search Console and resubmit the sitemap.
2. Publish the articles in the order given in `seo-content/README.md`.
3. After four to eight weeks, compare the searches in Search Console with KEYWORD-MAPPING.csv. Add search volumes from a keyword tool. None are included because none were available.
