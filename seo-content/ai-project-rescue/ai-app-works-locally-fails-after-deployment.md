---
title: "Why Your AI Application Works Locally but Fails After Deployment"
slug: ai-app-works-locally-fails-after-deployment
seoTitle: "AI App Works Locally but Fails After Deployment? Fix It"
metaDescription: "Your AI-built app runs on your computer but breaks online. Find the stage that fails, from build and start-up to data and login, and fix the usual causes."
category: AI Project Rescue
primaryKeyword: ai app works locally but not in production
secondaryKeywords: [ai app deployment failure, help launching ai generated application, fix replit application, bolt.new development help]
featuredImage: "The same app on a laptop and on a server. Dashed lines between them mark four missing items."
imageAlt: "Differences between an app on a laptop and on a live server"
h1: "Why Your AI Application Works Locally but Fails After Deployment"
canonical: https://blog.agiledigitaledge.com/ai-app-works-locally-fails-after-deployment/
status: draft ready for review
author: Agile Digital Edge
schemaType: BlogPosting
serviceLinks:
  - https://agiledigitaledge.com/ai-project-rescue
  - https://agiledigitaledge.com/ai-project-rescue/website-deployment-help
  - https://agiledigitaledge.com/ai-project-rescue/replit-development-help
  - https://agiledigitaledge.com/ai-project-rescue/bolt-development-help
relatedArticles:
  - https://blog.agiledigitaledge.com/review-ai-generated-app-before-launch/
references:
  - https://docs.replit.com/features/data-and-storage/development-and-production
  - https://docs.replit.com/help/deployment-and-publishing
---

On your computer it runs perfectly. You press deploy, wait two minutes and get a blank page.

The app did not change. Its surroundings did. Your computer has been quietly helping it all along.

**Short answer:** An app that works locally but fails online usually depends on something that exists only on your computer: an environment variable, a local database, an installed package or a file that was never uploaded. Find the first stage that fails, in this order: build, start, data, login, then domain. Read the first error in that stage's log and fix it before changing anything else.

## What your computer was doing for you

- It stored your settings in a hidden .env file.
- It ran a database, or let you use a test one.
- It kept packages from earlier experiments.
- It ignored the difference between Logo.png and logo.png.
- It ran in development mode, which forgives mistakes.
- It answered at localhost, and your login service trusted that address.

A server starts with none of this. It takes your code, follows the instructions and stops at the first thing it cannot find.

## Stage 1: The build fails

The host reports an error before the site goes live.

Run the production build on your own computer. In many JavaScript projects the command is `npm run build`. If it fails there too, you can fix it without waiting for the host.

Common causes:

- **Type or syntax errors** that development mode only warned about
- **Letter case in file names.** Many servers treat Header and header as two different files
- **A package used in the code but missing from the project list**
- **A different Node version** on the host
- **A setting needed during the build** that exists only on your computer

Scroll up to the first red line. The last error is often only the host saying that it gave up.

## Stage 2: The build passes, but the app does not start

You see error 500, 502 or "application failed to respond".

Open the runtime log, not the build log. Look for "undefined", "missing" or the name of a setting.

Compare the names in your .env file with the settings on the host. Check spelling, spaces and quotation marks. Then deploy again, since many hosts apply changes only to a new release.

If all the settings are there, check the start command and the port. Many hosts choose the port and pass it to your app. A fixed number in the code may not match.

## Stage 3: The app opens, but there is no data

The design loads and the lists are empty or keep spinning.

Ask which database the live app uses. It may be a new, empty one. Some platforms keep them apart on purpose. Replit, for example, uses [separate development and production databases](https://docs.replit.com/features/data-and-storage/development-and-production). Publishing does not copy your test records.

Other causes:

- The connection address still points to localhost.
- The database does not accept connections from your host.
- The tables were created on your computer but not in the live database.
- Access rules block the request.

Be careful here. Confirm which database is open before you run any command that changes or deletes data.

## Stage 4: Login fails

You sign in and land on localhost, or return to the login page.

The login provider sends people only to approved addresses. Add the live domain, with https. If you use Google or another social login, update the address there too.

Also check that the app itself knows its own public address. It is often stored in a setting with a name such as SITE_URL or APP_URL.

## Stage 5: It works for a while

This is the most confusing group, because the first test passes.

**Uploads disappear.** Some hosts reset the app's disk with each release. Replit says this about published apps in its [publishing guide](https://docs.replit.com/help/deployment-and-publishing). Store files in object storage instead.

**The first visit is slow.** The host puts the app to sleep when nobody uses it.

**Long tasks stop.** Server functions often have a time limit. A report that takes two minutes needs a background job.

**It goes offline at the end of the month.** You may have reached a plan limit. Check usage before you look for a bug.

**Scheduled jobs never run.** Your computer was running them. The host needs its own schedule.

## Find your fault fast

| Message or symptom | Look here |
| --- | --- |
| Module not found | Letter case, missing package, file not committed |
| Process exited with code 1 | The first error above that line |
| 500 on every page | Missing setting or failed database connection |
| 502 or health check failed | Port, address or slow start |
| CORS error in the browser | The API does not allow your live domain |
| 404 when you refresh a page | The host needs a rule for app addresses |
| Mixed content warning | Something still loads over http |
| Old version still showing | Cache, or the deployment did not go live |

## Give your AI tool the right information

"It doesn't work after deployment" leads to guesses. Try this:

> The build succeeds on my host. The app then fails to start. This is the first error in the runtime log. These are the names of the environment variables set on the host, without values. Explain the most likely cause. Do not change any code yet.

Never paste the values. If you have already shared a secret key in a chat or a screenshot, replace it.

## Stop it happening again

1. Keep a file that lists the names of all settings, with no values.
2. Run the production build before each release.
3. Keep a test version online that uses its own database.
4. Release small changes.
5. Know how to return to the previous version, and try it once.
6. Test the live site after each release: open, sign in, save, pay, receive the email.

## FAQs

**Why does it work in the preview and not on my domain?**
The preview may use different settings and a different address. Check the settings for the live environment first, then the allowed login addresses.

**Should I change to another host?**
Only if yours cannot run your type of app. A missing setting will be missing on the next host too.

**Is it safe to turn off strict checks to make the build pass?**
It gets you online and hides the fault. The same error may then appear in front of a user. Fix the cause where you can.

**How long does it take to fix a failed deployment?**
A missing setting can take minutes. An app that was built around local files or a local database needs more work. The logs normally show which one it is.

## Your next ten minutes

Decide which stage fails. Open that log. Copy the first error into a note with the time. You have now done the most useful part of the diagnosis.

If the message means nothing to you, [send it to us with a short description](https://agiledigitaledge.com/ai-project-rescue#explain&project=hosting&problem=works-locally), with any keys removed. We have more detail on [deployment help](https://agiledigitaledge.com/ai-project-rescue/website-deployment-help), [Replit apps](https://agiledigitaledge.com/ai-project-rescue/replit-development-help) and [Bolt projects](https://agiledigitaledge.com/ai-project-rescue/bolt-development-help). If the app is almost ready, use our [pre-launch review](https://blog.agiledigitaledge.com/review-ai-generated-app-before-launch/) next.
