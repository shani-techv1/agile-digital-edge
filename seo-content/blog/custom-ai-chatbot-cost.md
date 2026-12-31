---
title: "How Much Does a Custom AI Chatbot Cost?"
slug: custom-ai-chatbot-cost
seoTitle: "How Much Does a Custom AI Chatbot Cost in 2027?"
metaDescription: "Custom AI chatbot cost explained: published build ranges, monthly running costs, what raises the price and how to decide between off-the-shelf and custom."
category: AI Automation
primaryKeyword: custom ai chatbot cost
secondaryKeywords: [ai chatbot development cost, chatbot pricing, rag chatbot cost]
featuredImage: "Chat window sitting on top of layers labelled content, rules, connections and monitoring."
imageAlt: "The layers of work behind an AI chatbot"
h1: "How Much Does a Custom AI Chatbot Cost?"
canonical: https://blog.agiledigitaledge.com/custom-ai-chatbot-cost/
status: draft ready for review
author: Agile Digital Edge
schemaType: BlogPosting
serviceLinks:
  - https://agiledigitaledge.com/services/ai-chatbot-development
relatedArticles:
  - https://blog.agiledigitaledge.com/integrate-ai-into-existing-application/
references:
  - https://www.rapidevelopers.com/cost/ai-chatbot-development-cost
  - https://sfailabs.com/guides/rag-development-costs-breakdown
  - https://genai.owasp.org/top-10-for-llm-applications-2026/
---

You can add a chatbot to a website this afternoon for the price of lunch. You can also spend six figures on one. Both will show a small bubble in the corner of the page.

The difference is what happens after somebody types a question.

**Short answer:** Published 2026 estimates put simple FAQ bots at about $5,000 to $25,000 and custom bots that answer from company content at about $12,000 to $60,000. Complex, connected systems can cost $100,000 or more. Monthly costs include AI usage, hosting, monitoring and content updates. Integrations and the ability to take actions raise the price most.

## Published ranges

Vendors define "chatbot" differently, so treat these as rough guides. They are not our prices.

| Source | Smaller project | Larger project |
| --- | --- | --- |
| [RapidDev](https://www.rapidevelopers.com/cost/ai-chatbot-development-cost) | $5,000 to $25,000 for a rule-based or FAQ bot | $12,000 to $60,000 using your content, $100,000 to $250,000+ for enterprise bots that take actions |
| [SFAI Labs](https://sfailabs.com/guides/rag-development-costs-breakdown) | $15,000 to $40,000 for basic work | $40,000 to $120,000 for a custom knowledge system |

RapidDev also estimates $60 to $1,300 a month in AI model fees for 10,000 conversations. The spread is large because message length, model choice and design affect usage.

## Four kinds of chatbot

**1. Guided bot.** Visitors choose from buttons. It is predictable and suits bookings, simple support or lead questions. It may not need AI at all.

**2. Ready-made AI bot.** You connect website pages or documents to an existing product and pay monthly. It is a sensible first test.

**3. Custom knowledge bot.** It searches approved content, answers in its own words and shows sources. This approach is often called retrieval-augmented generation, or RAG.

**4. Bot that takes action.** It can check an order, change an appointment or update a CRM. It needs identity checks, permissions and careful testing.

Each step adds usefulness and responsibility. Buy the lowest step that solves the problem.

## What you are paying for

| Work | Questions it answers |
| --- | --- |
| Discovery | Which questions, which users, what counts as success? |
| Content preparation | Are documents correct, current and allowed to be used? |
| Conversation design | What does it say when it does not know? |
| Search and AI setup | Does it find the right information? |
| Integrations | What can it read or change in other systems? |
| Safety | What must it never reveal or do? |
| Testing | How does it perform on real questions? |
| Human handover | Who takes over, and what do they see? |
| Monitoring | How are bad answers found and corrected? |

The visible chat window is a small part of this list. Content preparation is the part clients most often underestimate. If three documents give three different refund periods, no model can know which is right.

## What raises the price

- **Private information.** A public FAQ bot and a bot that shows account details need different security.
- **Number of systems.** Each connection has its own access, limits and failures.
- **Actions.** Reading an order status is easier than issuing a refund.
- **Languages.** Content, testing and support must cover each one.
- **Channels.** Website, WhatsApp and phone behave differently.
- **Regulation.** Health, finance and legal topics need review and records.

## Monthly costs

Plan for:

- AI model usage
- hosting, database and search
- chat platform or messaging fees
- monitoring and security updates
- staff time to review conversations
- content updates

To estimate usage, multiply conversations by average messages, then by the tokens per message and the provider's price. Input includes the instructions and documents sent with each question, not only what the visitor typed. Set a spending limit and an alert from the first day.

## A worked example

A software company receives 1,500 support questions a month. Staff spend six minutes on each, at a cost of $28 an hour.

- Current cost: 150 hours, or $4,200 a month
- Assume 35 percent are fully resolved by the bot: 525 questions
- Time saved: 52.5 hours, or $1,470 a month
- Running cost and review time: $500 a month
- Net value: $970 a month

A $25,000 build would take about 26 months to pay back. If the company first improves its help pages and uses a ready-made bot for $150 a month, it may get part of the benefit almost immediately.

At 8,000 questions a month, the custom build looks far better. Volume matters more than excitement.

All figures here are invented. Test the 35 percent with your own questions, and count only cases where the customer did not need to come back.

## Ready-made or custom?

Choose **ready-made** if your content is public, volume is modest and standard features cover your needs.

Choose **custom** if you need special permissions, several internal systems, control of data location or behavior that products cannot offer.

A good path is to run a ready-made tool for a month, save the unanswered questions, and use them to write the specification for a custom one.

## How to keep the bot honest

1. Give it approved content and nothing else as a source.
2. Show links to sources.
3. Let it say "I don't know" and offer a person.
4. Test 100 real questions, including rude, unclear and misleading ones.
5. Do not let it promise prices, refunds or legal terms unless your rules control the result.
6. Limit access. Security group OWASP places [prompt injection and sensitive information disclosure](https://genai.owasp.org/top-10-for-llm-applications-2026/) at the top of its 2026 list for these applications.
7. Tell visitors they are talking to an automated assistant.

## Questions for a supplier

- How will you measure correct answers?
- Can we see and correct the source content?
- What data goes to the model provider, and how long is it kept?
- What happens if the model or its price changes?
- How does a visitor reach a person?
- Who owns the prompts, code and conversation data?
- What will running it cost at double the volume?

## FAQs

**How long does it take to build?**
RapidDev suggests two to four weeks for a rule-based bot and 8 to 16 weeks for a custom bot using your data. Untidy content adds time.

**Do we have to train our own model?**
Usually not. Most business bots use an existing model together with company content.

**Can the chatbot collect leads?**
Yes. Ask only for what you need, explain why and test that records reach the CRM.

**Will it work without mistakes?**
No. Design it so that mistakes are limited, noticed and corrected.

## Begin with 50 questions

Export 50 recent customer questions and mark the ones your website already answers clearly. If most of them are not covered, improve the content first. It helps people today and gives a future chatbot something reliable to use.

When you have the list, our [AI chatbot development team](https://agiledigitaledge.com/services/ai-chatbot-development) can help you compare options. See also [how to add AI to an existing application](https://blog.agiledigitaledge.com/integrate-ai-into-existing-application/).
