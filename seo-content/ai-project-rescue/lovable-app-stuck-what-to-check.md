---
title: "Built an App With Lovable but Stuck? Here's What to Check Next"
slug: lovable-app-stuck-what-to-check
seoTitle: "Lovable App Stuck? What to Check Next, in Order"
metaDescription: "Lovable login failing, data missing or emails not sending? Work through these checks for Supabase, redirect addresses, access rules, keys and publishing."
category: AI Project Rescue
primaryKeyword: lovable app not working
secondaryKeywords: [fix lovable app, lovable supabase integration help, lovable app deployment help, hire lovable developer]
featuredImage: "An app window with three labelled layers beneath it: login, data rules, publishing. One layer glows."
imageAlt: "The layers to check when a Lovable app stops working"
h1: "Built an App With Lovable but Stuck? Here's What to Check Next"
canonical: https://blog.agiledigitaledge.com/lovable-app-stuck-what-to-check/
status: draft ready for review
author: Agile Digital Edge
schemaType: BlogPosting
serviceLinks:
  - https://agiledigitaledge.com/ai-project-rescue
  - https://agiledigitaledge.com/ai-project-rescue/lovable-development-help
relatedArticles:
  - https://blog.agiledigitaledge.com/ai-mvp-to-production-ready-product/
references:
  - https://docs.lovable.dev/integrations/github
  - https://supabase.com/docs/guides/database/postgres/row-level-security
  - https://supabase.com/docs/guides/getting-started/api-keys
  - https://docs.lovable.dev/tips-tricks/external-deployment-hosting
---

Your Lovable app looked finished. Then a friend tried to sign in, and nothing happened. Or they did sign in, and the dashboard was empty.

You could ask the chat to fix it again. Before you spend more credits, find out which layer has the fault. A prompt cannot repair a setting that lives in another service.

**Short answer:** Go back to the last version that worked, then check the layers in order: login redirect addresses, database access rules, secret keys, email setup and publishing. An empty screen after login often means that Supabase access rules are blocking the rows. A login that works only in the preview often means that your live address is missing from the allowed list.

## First, stop the spiral

A common pattern goes like this. You report a bug. The chat changes three files. The bug moves. You report the new one. An hour later, neither version works.

Open the version history and return to the last good state. Then connect GitHub if you have not done so. Lovable's documentation says the [connection works in both directions](https://docs.lovable.dev/integrations/github) and creates a new repository. You now have a record outside the chat, and a developer can see exactly what changed.

## Problem 1: Login works in preview but not live

Your app sends people away to sign in and expects them to be sent back. The login service returns them only to addresses it trusts.

Check these places:

1. In your authentication settings, look for the site address and the list of redirect addresses.
2. Add your live domain, with https and with or without www, exactly as people use it.
3. If you offer Google sign-in, check the allowed addresses in your Google project too.
4. Test in a private window, since your own browser may still be signed in.

If people land on localhost after login, a development address was left in the settings.

## Problem 2: The user is signed in, but the page is empty

This one confuses people because there is no error message.

Supabase uses Row Level Security, a set of rules that decide which rows each user may read or change. When it is switched on and [no rule allows access](https://supabase.com/docs/guides/database/postgres/row-level-security), a query simply returns nothing.

To test it, look in the table editor. If the rows exist but the app does not show them, a rule is the likely cause. Also check that each row stores the ID of the user who owns it. Rows created during early testing often have none.

## Problem 3: The user sees too much

The quick way to fix problem 2 is to turn the rules off. Please don't. The data will appear, and it may appear for everyone.

Create two test users. Give each one a record. Sign in as the first and try to open the second record by copying its address. Then try to edit it. Both attempts should fail.

A rule that says "any signed-in user may read this table" can look safe because it needs a login. Anyone can create a login.

## Problem 4: A key is in the wrong place

Supabase projects have a publishable key, which can appear in the browser, and a [secret key that must not](https://supabase.com/docs/guides/getting-started/api-keys). Older projects call these the anon and service role keys. The secret one ignores your access rules.

If a secret key was ever placed in the app's front end or a public repository, replace it. Deleting the line is not enough, because older copies still contain it.

The same goes for payment, email and AI provider keys. They belong in server functions.

## Problem 5: Emails never arrive

Check three things in this order.

- **Is anything sent?** Look at the logs of the function that sends the message.
- **Is the sender allowed?** Your email provider will ask you to verify your domain with DNS records.
- **Is it a login email?** Built-in email for sign-up and password resets is meant for testing in many setups and has low limits. Real use usually needs your own mail provider.

## Problem 6: Payments go through, but nothing unlocks

Many first versions treat the "thank you" page as proof of payment. A customer may close the window before it loads, or open that page without paying.

The payment provider should send a message to your server, and your server should check it before changing the account. Use test mode, then try a successful payment, a declined card and a closed browser.

## Problem 7: It will not run on your own hosting

You can publish from Lovable or host the code elsewhere. The project type matters. Lovable's [guide to external hosting](https://docs.lovable.dev/tips-tricks/external-deployment-hosting) separates older apps, which can use static hosting, from newer ones that need a server.

If only the home page loads and other addresses show "not found", the host probably needs a rule that sends every address to the app. If nothing loads, look for missing environment variables.

## Which problem do you have?

| What you see | Check first |
| --- | --- |
| Sent back to the login page | Redirect addresses |
| Empty lists | Access rules and the owner ID on each row |
| Other people's data | Access rules, today |
| Works for you only | Your browser session, then the data for a new user |
| "Failed to fetch" | Server function logs and allowed origins |
| Fine in preview, broken on your domain | Redirect addresses and environment settings |

## When to bring in a developer

Carry on alone if you can find the setting and test the result with two accounts. Ask for help if the app holds personal data and you are unsure about its rules, if payments are involved or if you have gone back to an older version more than twice.

You do not have to give up Lovable. A developer can work in the connected repository while you go on editing the screens. Just agree who is working on what.

## FAQs

**Can I hire someone to finish my Lovable app?**
Yes. Share the published link and describe who should see what. Access to the code can follow through GitHub once you have agreed the work.

**Will I lose my app if I move away from Lovable?**
The code can stay with you in GitHub. The database, users, files and server functions need their own migration plan.

**Is Supabase the problem?**
Usually not. It is doing what its rules say. The rules may be missing or may not match what your app expects.

**How do I report a bug to the chat more clearly?**
Give the page, the action, the expected result and the actual result. Add the exact error and ask for the cause before any change.

## Pick one layer

Run the two-account test first, because it covers login, rules and ownership together. Write down what each user sees.

If the result worries you or makes no sense, [tell us what happened](https://agiledigitaledge.com/ai-project-rescue#explain&project=web-app&tool=lovable&problem=login). See also our independent [Lovable development help](https://agiledigitaledge.com/ai-project-rescue/lovable-development-help) and the guide to [turning an AI-built MVP into a real product](https://blog.agiledigitaledge.com/ai-mvp-to-production-ready-product/).
