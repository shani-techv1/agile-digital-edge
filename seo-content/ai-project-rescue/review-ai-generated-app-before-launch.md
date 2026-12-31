---
title: "How to Review Your AI-Generated Application Before Launch"
slug: review-ai-generated-app-before-launch
seoTitle: "Review Your AI-Generated App Before Launch: 8 Tests"
metaDescription: "Test your AI-built app before launch with eight practical checks for access, input, payments, failure, speed and recovery. Most need no coding knowledge at all."
category: AI Project Rescue
primaryKeyword: review ai generated app before launch
secondaryKeywords: [ai code review service, test ai built app, ai app security check]
featuredImage: "A test sheet with eight boxes next to a phone. Five are ticked, one is circled in red."
imageAlt: "Test sheet for reviewing an AI-built app before launch"
h1: "How to Review Your AI-Generated Application Before Launch"
canonical: https://blog.agiledigitaledge.com/review-ai-generated-app-before-launch/
status: draft ready for review
author: Agile Digital Edge
schemaType: BlogPosting
serviceLinks:
  - https://agiledigitaledge.com/ai-project-rescue
  - https://agiledigitaledge.com/ai-project-rescue/ai-generated-code-fixing
relatedArticles:
  - https://blog.agiledigitaledge.com/mvp-launch-checklist-non-technical-founders/
references: []
---

You have used your app a hundred times. That is the problem. You know which button to press, which field to fill in first and what to avoid.

A review means using the app as someone who knows none of that, and as someone who wants to break it.

**Short answer:** Before launch, test an AI-built app with at least two user accounts and one administrator. Check that users cannot see or change each other's data, that bad input and repeated clicks are handled, that payments are confirmed by the server, and that you can restore a backup. Write down each result. Have a developer review access rules, secret keys and payments.

## Set up a fair test

- Use a test version with its own database. Never try to break the app that customers use.
- Create accounts called User A, User B and Admin.
- Use two browsers or private windows, so you can be two people at once.
- Turn on your payment provider's test mode.
- Open a simple table with these columns: test, expected, result, how serious.

Allow half a day. Ask one other person to repeat tests 1 to 4.

## Test 1: Can A see B's things?

This is the one to run if you run no other.

Sign in as B and create a record. Copy its address. Sign in as A and open that address. Then try to edit and delete it.

Repeat with files. Upload a document as B and open its link as A, then in a window where nobody is signed in.

**Pass:** A gets a "not found" or "not allowed" message each time.
**Fail:** Stop here and fix it. Nothing else on the list is more urgent.

## Test 2: Can A act as an admin?

Sign in as Admin and copy the addresses of the admin pages. Open them as A.

A page may refuse to open and the action behind it may still work. You cannot always see that from the screen, so put it on the list for a developer.

## Test 3: What happens with strange input?

Try each of these in your main form:

- Nothing at all
- A name with an apostrophe or accent, such as O'Neill or Zoë
- A very long text
- A negative number and a zero
- A date in the past
- An emoji
- The wrong type of file, and a very large one

**Pass:** The app explains the problem beside the right field and keeps what you typed.
**Fail:** A blank screen, a technical message or, worst of all, a success message for something that was not saved.

## Test 4: What if it happens twice?

Double-click the submit button. Press Back after paying and pay again. Open the same form in two tabs and save both.

You should end up with one order, one email and one charge. If there are two, the server is not checking for repeats.

## Test 5: Does money match reality?

In test mode, go through these cases:

1. A normal payment
2. A declined card
3. A payment where you close the browser before returning to the app
4. A refund
5. A cancelled subscription, if you have one

After each, compare your payment provider, your database and the email the customer received. All three should agree. Case 3 finds the most mistakes.

## Test 6: What if something else fails?

Switch the phone to flight mode while saving. Then ask a developer to use a wrong key for one outside service on the test version.

**Pass:** The app says that something went wrong and offers another try. You can find the failure in a log.
**Fail:** It spins for ever, or shows success.

If your app uses AI, also test an empty answer, a very slow one and a rude or misleading question. Decide what a user should see each time.

## Test 7: Is it usable on an ordinary phone?

Borrow an older phone and use mobile data. Complete the main journey with one hand. Increase the text size in the phone's settings.

Then try the main journey on a computer with only the keyboard. Tab should move through the page in a sensible order, and you should always see where you are. People who cannot use a mouse depend on this.

## Test 8: Can you get yesterday back?

Restore a backup to a separate database and open the app with it. Time how long it takes.

Next, put the previous version of the app back online, on the test version. If either step is unclear, write the instructions now. You will not want to work them out during an outage.

## What you cannot see from the outside

Some risks need a person who reads the code. Ask for a review of:

- Checks on every server action, not only on pages
- Access rules on each database table
- Secret keys in the code, its history and the browser files
- Outdated packages with known security faults
- What is written to logs, especially personal data
- Limits on sign-in attempts, messages and costly AI requests

You can ask an AI tool to look too. It may find real problems, and it may also miss some or report ones that do not exist. Treat it as an extra pair of eyes, not as approval.

## Decide: launch, limit or wait

| Result | Decision |
| --- | --- |
| A failure in test 1, 2 or 5 | Wait |
| A failure in test 4 or 8 | Fix it before you invite the public |
| Small failures in 3, 6 or 7 | Launch to a small group while you fix them |
| All clear | Launch, watch the logs and repeat after big changes |

Keep the table. After the next change, you can run the same tests in much less time. A developer can also turn the important ones into automatic tests.

## FAQs

**Is this the same as a security audit?**
No. It finds common faults that anyone can see. An app with sensitive data or many users may need a professional security test as well.

**How often should I do it?**
Run tests 1, 4 and 5 after any change to login, data or payments. Run the full set before a large release.

**Can I let friends test it?**
Yes, and do not explain how it works. Watch where they get stuck. Use made-up data until test 1 has passed.

**What if the app fails several tests?**
That is common and useful. You found it before your customers did. Sort the failures by harm and fix one cause at a time.

## Run the first test now

You need two accounts and five minutes. If A can see B's record, you know what to do next. If not, move on to test 2.

If you want a developer to cover the parts you cannot see, [ask for a review](https://agiledigitaledge.com/ai-project-rescue#explain&project=web-app&problem=code-review). Our [AI-generated code fixing](https://agiledigitaledge.com/ai-project-rescue/ai-generated-code-fixing) page explains what we look at. For everything around the app, from legal pages to support, use the [launch checks for founders](https://blog.agiledigitaledge.com/mvp-launch-checklist-non-technical-founders/).
