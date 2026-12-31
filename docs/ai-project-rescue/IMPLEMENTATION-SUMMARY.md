# AI Project Rescue: what was built

Prepared 30 December 2026. Nothing has been deployed, committed or published.

## Pages

- `/ai-project-rescue`: main page with the six-step form
- 11 pages for tools and problems, each with its own content, form and preselected answers. See [CONTENT-INVENTORY.md](CONTENT-INVENTORY.md)
- `/ai-project-rescue/schedule-a-call`: calendar and call request form. It is kept out of search results and the sitemap

The brief suggested 14 supporting pages. Four of them overlapped, so their topics share a page:

| Suggested page | Covered by |
| --- | --- |
| vibe-coding-help | ai-generated-code-fixing |
| cursor-development-help and claude-code-help | cursor-claude-code-help |
| mvp-completion | app-completion |

## How an enquiry travels

1. The visitor completes the form. Answers stay in the browser's memory and are lost if the page is reloaded.
2. `/api/project-rescue` checks every answer, blocks bots, repeated enquiries and more than five enquiries an hour from one address.
3. The enquiry is saved in Leads with a reference such as `APR-7K3MQ9XV`.
4. Screenshots, if switched on, are cleaned and stored privately.
5. The team receives an email. The customer receives an acknowledgement.

The visitor sees a confirmation if the enquiry was saved or the team email was sent. If both fail, they see an error and keep their answers.

## Where things are

| Part | Location |
| --- | --- |
| Form choices | `data/rescue/options.js` |
| Main page copy | `data/rescue/hub.js` |
| Supporting page copy | `data/rescue/pages-code.js`, `pages-platforms.js`, `pages-growth.js` |
| Notes on existing service pages | `data/rescue/notes.js` |
| Validation, emails, suggestion rules, booking | `lib/rescue/` |
| Form and calendar components | `components/rescue/` |
| CMS fields | `collections/Leads.ts`, `collections/RescueScreenshots.ts` |
| Articles | `seo-content/ai-project-rescue/` |

## Links from the existing site

- Main navigation on screens of 1280 px and wider, the Services menu at every size, and the mobile menu
- Homepage section below the services
- A short note on 15 service pages
- Contact page, footer, services page, chat answers, sitemap and `llms.txt`
- The chat greeting says "Stuck with your project?" on service pages. It replaces the usual greeting there, so no second floating button was added

## Changes to shared code

- `lib/leads/enquiry.js` accepts uploads and extra reply fields. A repeated enquiry now returns the first reference. The contact, audit and white-label forms still use it.
- The minimum time check for the audit form moved to `lib/leads/guard.js`.
- `components/content/ContentPage.jsx` accepts a different button link and an extra section.
- The Privacy Policy now lists project links, descriptions and screenshots among the information collected.
