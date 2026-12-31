export const aiAndSearchPages = [
  {
    slug: "ai-automation",
    group: "AI and automation",
    updated: "2026-12-30",
    name: "AI Automation Services",
    card: "Automate repetitive document, support, reporting and data tasks, with people in control.",
    eyebrow: "Workflow automation and AI integration",
    h1: "AI Automation Services for Everyday Business Workflows",
    seoTitle: "AI Automation Services for Business | Agile Digital Edge",
    seoDescription:
      "AI automation for enquiries, documents, support, reporting and CRM work, connected to the tools you use, with human review built in. Discuss a workflow.",
    intro:
      "Some tasks eat hours because information has to be read, sorted, copied and checked. We build automations that do the repetitive part, connect to your existing tools and leave decisions with your team.",
    cta: "Discuss a Workflow",
    secondary: ["See example workflows", "#examples"],
    answer: [
      "How can a business automate repetitive tasks with AI?",
      "Choose one frequent task with a clear input and output, such as sorting enquiries or pulling details from invoices. Record how it is done now and how often it goes wrong. Use ordinary rules for the predictable steps and AI for reading or drafting text. Add human approval where mistakes matter, test on past examples, then measure time saved and errors before expanding.",
    ],
    sections: [
      {
        id: "examples",
        h: "Workflows that suit automation",
        table: {
          caption: "Example AI automation workflows",
          head: ["Workflow", "What the automation does", "What a person still does"],
          rows: [
            ["Website enquiries", "Reads the message, tags the service, checks for duplicates and creates a CRM record", "Replies and qualifies the lead"],
            ["Supplier invoices", "Extracts fields and compares them with the purchase order", "Approves exceptions and payments"],
            ["Support inbox", "Suggests a category and a draft based on your help articles", "Edits and sends"],
            ["Product data", "Drafts descriptions from verified specifications", "Checks facts and tone"],
            ["Monthly reports", "Collects figures and writes a first summary", "Explains causes and recommends action"],
            ["Meeting notes", "Lists decisions and tasks in your project tool", "Confirms owners and dates"],
          ],
        },
        after: ["These are examples of what can be built, not client results. The value depends on your volume and on how consistent the input is."],
      },
      {
        h: "Where AI belongs, and where a simple rule is better",
        p: [
          "If a step can be written as “when this happens, do that”, use a normal automation. It is cheaper, faster and gives the same answer every time. AI is worth using where language, images or messy documents need interpreting. Most useful systems combine the two: rules for moving data, AI for reading it, and people for judgement.",
          "We advise against automating final decisions on hiring, credit, medical matters, legal advice or anything where a wrong answer harms someone and cannot be reversed.",
        ],
      },
      {
        h: "What we build",
        cards: [
          ["Tool-to-tool automation", "Forms, email, spreadsheets, CRM, helpdesk and store data connected through APIs."],
          ["Document processing", "Extraction, classification and checks for invoices, forms and contracts, with an exceptions queue."],
          ["Assistants on your content", "Internal search and question answering based on approved documents. See [AI chatbot development](/services/ai-chatbot-development)."],
          ["AI features in your product", "Summaries, search, recommendations or drafting inside an existing application."],
        ],
      },
      {
        h: "How a project runs",
        steps: [
          ["Map the task", "Volume, time spent, systems involved, typical exceptions and the cost of a mistake."],
          ["Check it is worth automating", "If the saving is small or the process changes every week, we will tell you."],
          ["Build a pilot", "One workflow, tested on past examples with known answers."],
          ["Run it beside the manual process", "Your team compares results and reports what the automation gets wrong."],
          ["Release with controls", "Logs, limits, alerts, approval steps and a way to switch it off."],
          ["Review", "Accuracy, running cost and time saved, then a decision on the next workflow."],
        ],
      },
      {
        h: "Data, privacy and control",
        p: ["Before any data goes to an AI service, we agree what can be sent, where it is processed and how long it is kept."],
        list: [
          "Only the fields the task needs are shared",
          "Provider data-use and retention settings are checked for your account",
          "Access follows the permissions people already have",
          "Outputs that affect customers or money can require approval",
          "Actions are logged so errors can be traced",
          "Text inside emails and documents is treated as data, never as instructions",
        ],
      },
      {
        h: "How to tell if a workflow is ready",
        p: ["Good candidates share most of these traits. If yours has fewer than half, tidy the process first."],
        list: [
          "It happens at least several times a week",
          "Two people doing it would reach the same result",
          "You have past examples with known correct answers",
          "The systems involved have an API or a reliable export",
          "Someone owns the process and can approve changes",
          "A mistake can be noticed and reversed",
          "The time it takes now is known, even roughly",
          "The steps are unlikely to change next month",
        ],
      },
      {
        h: "What affects the cost",
        p: [
          "Build cost depends on the number of systems, the quality of their APIs, the range of exceptions and the review screens needed. Running cost depends on volume, the model used and the length of the text processed. We estimate both, because an automation that is cheap to build can still be costly to run.",
        ],
      },
    ],
    faqs: [
      { question: "Which process should we automate first?", answer: "Pick a task that happens often, follows a similar pattern, has examples you can test against and causes limited harm if something goes wrong. Sorting enquiries is usually a better start than automating contracts." },
      { question: "Will AI automation replace our staff?", answer: "The systems we describe here remove copying, sorting and first drafts. People still handle exceptions, relationships and decisions. How you use the time saved is up to you." },
      { question: "Can it work with our current software?", answer: "Usually, if the software has an API, a webhook or a reliable export. We check this first, since a closed system can change the cost of the whole project." },
      { question: "How accurate is AI automation?", answer: "It varies by task and input quality, so we test on your own past examples and report the results. No AI system is right every time, which is why review steps and exception queues are part of the design." },
      { question: "Do you use our data to train AI models?", answer: "We do not need to train a model for most automation work. How an AI provider treats data depends on its terms and account settings, which we review with you before going live." },
    ],
    related: ["ai-chatbot-development", "product-engineering", "offshore-software-development", "web-development"],
    articles: ["ai-and-human-creativity-how-they-can-work-together", "ai-automation-examples-small-business", "integrate-ai-into-existing-application", "ai-workflow-automation-digital-agencies"],
    closing: ["Pick one task that wastes your team's time", "Tell us what it is, how often it happens and which tools it touches. We will say whether AI is the right answer and what a pilot would involve."],
  },
  {
    slug: "ai-chatbot-development",
    group: "AI and automation",
    updated: "2026-12-30",
    name: "AI Chatbot Development",
    card: "Chatbots that answer from your own content and hand over to people when they should.",
    eyebrow: "Support, sales and internal assistants",
    h1: "AI Chatbot Development for Support, Sales and Internal Teams",
    seoTitle: "Custom AI Chatbot Development | Agile Digital Edge",
    seoDescription:
      "Custom AI chatbots that answer from your approved content, connect to your CRM or helpdesk and pass difficult questions to a person. Plan your chatbot.",
    intro:
      "A useful chatbot knows what it can answer and what it should pass on. We build assistants that draw on your approved content, connect to the systems behind it and show you where they fall short.",
    cta: "Plan Your Chatbot",
    secondary: ["Compare chatbot types", "#types"],
    answer: [
      "What does custom AI chatbot development involve?",
      "It starts with the questions the chatbot should answer and the sources it may use. Developers prepare that content, connect a language model, set rules for tone and limits, and link systems such as a CRM or order database. The chatbot is then tested against real questions, given a route to a human and monitored after launch, so wrong or missing answers can be corrected.",
    ],
    sections: [
      {
        id: "types",
        h: "Which type of chatbot do you need?",
        table: {
          caption: "Types of chatbot compared",
          head: ["Type", "How it answers", "Good for", "Limits"],
          rows: [
            ["Guided menu", "Fixed choices written in advance", "Opening hours, routing, simple forms", "Cannot handle unexpected questions"],
            ["Knowledge assistant", "Finds passages in your content and writes an answer", "Support, policies, product information", "Only as good as the content behind it"],
            ["Connected assistant", "Also reads live systems", "Order status, bookings, account questions", "Needs sign-in checks and dependable APIs"],
            ["Internal assistant", "Searches staff documents within permissions", "HR, operations, technical support", "Access rights have to be right first"],
          ],
        },
        after: ["Start with the simplest type that solves the problem. A guided menu that works is better than an AI assistant customers learn to avoid."],
      },
      {
        h: "What we build in from the start",
        cards: [
          ["Answers tied to sources", "The assistant uses approved pages and documents, and can link to them so users can check."],
          ["A clear “I don't know”", "When nothing reliable is found, it says so and offers a contact route."],
          ["Handover to people", "The conversation goes to your team with its history, so the customer does not start again."],
          ["Limits on actions", "Refunds, cancellations and account changes need checks or a person."],
          ["Protection against misuse", "Rate limits, input checks and tests for attempts to make the bot ignore its rules."],
          ["Useful reporting", "Unanswered questions, handovers and corrected answers, which often reveal gaps in your website too."],
        ],
      },
      {
        h: "Preparing your content",
        p: [
          "Most weak chatbots have a content problem. Two pages give different return periods, an old PDF is still online, or the answer exists only in a colleague's inbox. We begin by collecting real questions, matching them to sources and fixing conflicts. That improves your help pages even before the chatbot goes live.",
        ],
      },
      {
        h: "From first conversation to launch",
        steps: [
          ["Collect real questions", "Emails, tickets, chats and sales calls show what people actually ask."],
          ["Set the boundaries", "Topics to answer, topics to refuse, tone, languages and when to involve a person."],
          ["Prototype", "A private version using a limited set of content."],
          ["Test with known answers", "A question set is scored for accuracy, missing answers and unsafe replies."],
          ["Limited launch", "One page, one team or a share of visitors, with daily review."],
          ["Improve", "Content and rules are updated from what users asked."],
        ],
      },
      {
        h: "What a chatbot costs to build and run",
        p: [
          "The build depends on the type, the amount and state of your content, integrations, languages and sign-in needs. Running costs include AI usage, hosting, any chat platform license and time to review conversations. Ask for an estimate at low, expected and high message volumes so growth does not bring a surprise. We provide a quote after agreeing the questions and systems in scope.",
        ],
      },
      {
        h: "When not to use one",
        p: [
          "If you receive a handful of enquiries a week, a good contact page and a quick reply will do more for you. A chatbot is also a poor choice when most questions need expert judgement, or when nobody will have time to review its answers.",
        ],
      },
    ],
    faqs: [
      { question: "Can the chatbot use only our own information?", answer: "It can be restricted to approved sources and told to decline when nothing relevant is found. That greatly reduces unsupported answers, though no language model is completely free of errors, so testing and review still matter." },
      { question: "Can it connect to our CRM or helpdesk?", answer: "Yes, where the system offers a suitable API. Common tasks are creating a lead, opening a ticket, checking an order and passing the conversation to an agent." },
      { question: "How long does it take to build?", answer: "A guided bot or a small knowledge assistant takes far less time than one connected to accounts and orders. Content preparation is often the longest step. We give a schedule once the scope and sources are known." },
      { question: "Will visitors know they are talking to AI?", answer: "They should. We recommend a plain label and an easy way to reach a person. Some markets also have disclosure rules, so check what applies to you." },
      { question: "Can agencies offer chatbots under their own brand?", answer: "Yes. We can design and build the chatbot as a white-label project while you manage the client, the conversation design and the pricing." },
    ],
    related: ["ai-automation", "web-development", "/white-label-software-developer", "product-engineering"],
    articles: ["custom-ai-chatbot-cost", "integrate-ai-into-existing-application", "ai-and-human-creativity-how-they-can-work-together"],
    closing: ["Send us ten questions customers keep asking", "They are the best starting point for scope. We will suggest a chatbot type, or tell you if a better help page would do."],
  },
  {
    slug: "technical-seo",
    group: "Digital marketing",
    updated: "2026-12-30",
    name: "Technical SEO Services",
    card: "Find and fix crawl, indexing, rendering, speed and structured data problems.",
    eyebrow: "Audits with the development work included",
    h1: "Technical SEO Services from a Development Team",
    seoTitle: "Technical SEO Services & Audits | Agile Digital Edge",
    seoDescription:
      "Technical SEO audits and fixes for crawling, indexing, JavaScript rendering, Core Web Vitals and structured data, implemented by developers. Request a review.",
    intro:
      "An audit is only useful when somebody fixes what it found. Our developers can investigate how search engines crawl and render your site, rank the problems by effect and implement the changes.",
    cta: "Request a Technical Review",
    secondary: ["See what we check", "#checks"],
    answer: [
      "What does technical SEO include?",
      "Technical SEO makes sure search engines can find, read, understand and index the right pages. It covers crawl access, status codes, redirects, canonicals, sitemaps, internal links, JavaScript rendering, mobile layout, page speed, structured data and language targeting. It does not replace useful content or a good reputation, but problems here can stop both from having any effect.",
    ],
    sections: [
      {
        id: "checks",
        h: "What we check",
        cards: [
          ["Crawling and indexing", "Robots rules, noindex tags, sitemaps, soft 404s, duplicate URLs and pages Google found but left out."],
          ["Rendering", "Whether main content, links and metadata are in the HTML or appear only after scripts run."],
          ["Architecture", "Click depth, orphaned pages, faceted navigation, pagination and internal anchor text."],
          ["Speed", "Core Web Vitals from real users where data exists, plus lab tests to find the cause."],
          ["Structured data", "Valid markup that matches the visible page, with no invented ratings or claims."],
          ["International setup", "Language versions, hreflang pairs and regional URLs, where they are truly needed."],
        ],
      },
      {
        h: "Symptoms and where we look first",
        table: {
          caption: "Common technical SEO symptoms and likely causes",
          head: ["What you notice", "Common causes", "First check"],
          rows: [
            ["Pages are not indexed", "Noindex, weak internal links, duplicates, thin content", "URL Inspection in Search Console"],
            ["Traffic fell after a release", "Changed URLs, lost titles, blocked resources", "Compare templates before and after"],
            ["Impressions but no clicks", "Low position, wrong intent, vague title", "Queries by page, not site averages"],
            ["The wrong page ranks", "Overlapping pages, unclear links, canonical errors", "All URLs shown for the same query"],
            ["Slow on phones", "Large images, heavy scripts, slow server response", "Field data, then a lab trace"],
          ],
        },
      },
      {
        h: "What you receive",
        p: ["We write for the person who has to act on it. Every issue includes:"],
        list: [
          "What is wrong, with example URLs",
          "Why it matters, in plain language",
          "The change needed, down to template or setting",
          "Expected effort and any risk",
          "Priority compared with the other issues",
          "How to confirm it has been fixed",
        ],
        after: ["We can stop there, or make the changes ourselves on staging and test them with you."],
      },
      {
        h: "How the work runs",
        steps: [
          ["Access and goals", "Search Console, analytics and the pages that matter to the business."],
          ["Crawl and compare", "Crawl data is set against indexing, traffic and server responses."],
          ["Prioritize", "Problems affecting valuable templates come before cosmetic warnings."],
          ["Implement", "Changes are tested on staging and released in small groups."],
          ["Verify", "We recheck after search engines have recrawled, which can take days or weeks."],
        ],
      },
      {
        h: "Tool scores and what they leave out",
        p: [
          "A perfect score in an audit tool does not mean a page will rank, and a red warning does not always need fixing. Google's [Core Web Vitals](https://web.dev/articles/vitals) targets are assessed on real visits at the 75th percentile: largest contentful paint within 2.5 seconds, interaction to next paint within 200 milliseconds and layout shift of 0.1 or less. Lab tests help find causes but are not the same measurement.",
        ],
      },
      {
        h: "Technical SEO or full SEO support?",
        p: [
          "Choose technical SEO when you have a content team, a recent traffic drop, a complicated site or a [migration](/services/website-migration-seo) ahead. If you also need keyword research, content and link work each month, look at our [SEO service](/services/seo) and [monthly packages](/seo-packages).",
        ],
      },
    ],
    faqs: [
      { question: "How often should a technical SEO audit be done?", answer: "Before and after major changes, and about once or twice a year for a stable site. Large stores and publishers benefit from continuous monitoring, because new problems arrive with new pages." },
      { question: "Can you fix the issues as well as report them?", answer: "Yes. We are a development team, so we can change templates, redirects, rendering and speed on most common platforms. We can also support your own developers." },
      { question: "How soon will we see results?", answer: "Some fixes show soon after a page is recrawled, such as removing an accidental noindex. Others take weeks, and some changes have no visible effect on their own. We will not promise a ranking." },
      { question: "Does structured data improve rankings?", answer: "Not directly. It helps search engines understand a page and can make it eligible for certain result features. It has to describe what is on the page." },
      { question: "Do JavaScript websites have SEO problems?", answer: "They can. Search engines can render JavaScript, but it adds delay and risk. Sending the main content and links in the first HTML response is safer, and frameworks such as Next.js support this well." },
    ],
    related: ["seo", "website-migration-seo", "aeo-geo", "/seo-packages"],
    articles: ["wordpress-seo-checklist", "why-is-your-wordpress-website-slow", "website-migration-seo-checklist"],
    closing: ["Find out what is holding the site back", "Send the domain and the problem you have noticed. Tell us about any recent launch or redesign as well, because it often explains a lot."],
  },
  {
    slug: "aeo-geo",
    group: "Digital marketing",
    updated: "2026-12-30",
    name: "AEO and GEO Services",
    card: "Make your expertise easy for search engines and AI assistants to find, read and cite.",
    eyebrow: "Answer and generative engine optimization",
    h1: "AEO and GEO Services for AI Search Visibility",
    seoTitle: "AEO & GEO Services for AI Search | Agile Digital Edge",
    seoDescription:
      "AEO and GEO services covering crawl access, clear answers, entity facts and citations for Google AI features, ChatGPT and Perplexity. No guaranteed placement.",
    intro:
      "People now ask full questions and read a summary before they visit a website. We help your pages become a clear, reliable source for those answers, using work that also supports ordinary search.",
    cta: "Request an AI Search Review",
    secondary: ["What we work on", "#work"],
    answer: [
      "What are AEO and GEO?",
      "Answer engine optimization (AEO) means writing and structuring pages so search tools can give a direct answer from them. Generative engine optimization (GEO) means improving the chance that AI assistants find, understand and cite your content. Both rest on accessible pages, specific answers, consistent business facts and trusted mentions elsewhere. No provider can guarantee that an AI tool will mention your company.",
    ],
    sections: [
      {
        h: "How AEO, GEO and SEO relate",
        table: {
          caption: "SEO, AEO and GEO compared",
          head: ["", "SEO", "AEO", "GEO"],
          rows: [
            ["Aim", "Be found and visited", "Be used as the direct answer", "Be understood and cited by AI tools"],
            ["Typical question", "“cms migration services”", "“how long does a cms migration take”", "“who can move our custom CMS to WordPress”"],
            ["Main work", "Technical health, content, links", "Short answers, lists, tables, FAQs", "Consistent facts, original detail, outside mentions"],
            ["How it is measured", "Clicks, rankings, enquiries", "Impressions and clicks on question queries", "Referrals from AI tools, sampled prompts"],
          ],
        },
        after: ["There is a lot of overlap. Google's [guidance for its generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) points back to SEO fundamentals and useful, original content, and says no special file or markup is needed."],
      },
      {
        id: "work",
        h: "What we work on",
        cards: [
          ["Access", "Checking that search crawlers, including those used by AI search tools, can reach and read your pages."],
          ["Answers", "Adding direct answers near the top of relevant pages, supported by detail, examples and tables."],
          ["Entity facts", "Making sure your name, location, services and markets agree across your site, schema and profiles."],
          ["Evidence", "Replacing vague claims with sources, dates, methods and named authors where you can provide them."],
          ["Real questions", "Using Search Console queries, sales calls and support tickets to decide what to answer."],
          ["Outside sources", "Identifying the directories, publications and partners where accurate mentions would help buyers."],
        ],
      },
      {
        h: "Search access and training access are separate",
        p: [
          "Several companies use different crawlers for search and for model training. OpenAI, for example, lists OAI-SearchBot for search and GPTBot for training in its [crawler documentation](https://developers.openai.com/api/docs/bots). You can allow one and block the other. We explain the options and apply your choice. We do not change training permissions without asking.",
        ],
      },
      {
        h: "What we will not do",
        list: [
          "Promise a mention in ChatGPT, Gemini, Perplexity or Google AI Overviews",
          "Hide text or instructions on a page to influence AI tools",
          "Create fake reviews, awards, authors or citations",
          "Publish hundreds of thin question pages",
          "Report a handful of prompts as if they were market share",
        ],
      },
      {
        h: "How we measure progress",
        p: [
          "AI visibility is hard to measure exactly, because answers change by user, location and day. We use several signals together: Search Console data, visits that arrive from AI tools, a fixed set of prompts checked on a schedule, and enquiries that mention an assistant. Each has gaps, and our reports say so.",
        ],
      },
      {
        h: "Where to begin",
        steps: [
          ["Review", "Crawl access, key facts, top questions and the pages that should answer them."],
          ["Fix the basics", "Rendering, indexing, contradictions and pages that never state what the company does."],
          ["Improve priority pages", "Usually a few commercial pages and the articles that already earn impressions."],
          ["Track and adjust", "A regular check on queries, referrals and prompts, with changes based on what appears."],
        ],
      },
    ],
    faqs: [
      { question: "Do we need an llms.txt file?", answer: "It is optional. Google says it is not needed for its AI features. Some tools may read it, and it is harmless if accurate, but it should not come before crawl access, clear pages and useful content." },
      { question: "Can you get our company into Google AI Overviews?", answer: "We can improve the pages and facts Google relies on. We cannot guarantee inclusion, and nobody outside Google can." },
      { question: "Is GEO different from SEO?", answer: "The goal is slightly different, but the foundation is shared. Pages need to be accessible, accurate and useful. GEO adds more attention to consistent facts, citations and the way AI tools phrase questions." },
      { question: "Will allowing AI crawlers put our content into training data?", answer: "It depends on the crawler. Some companies use separate crawlers for search and training, so you can choose. Blocking is set in robots.txt, and well-known crawlers state whether they follow it." },
      { question: "How do I optimize a WordPress site for AI search?", answer: "Check that important content is in the HTML, answer the main question early, keep business facts consistent, add authors and dates, cite sources and remove outdated pages. Then improve the pages that already receive impressions." },
    ],
    related: ["seo", "technical-seo", "content-creation", "/seo-packages"],
    articles: ["how-to-optimize-a-wordpress-website-for-seo-and-ai-search-in-2026", "wordpress-seo-checklist"],
    closing: ["See how clearly your site explains the business", "Send your domain and three questions you wish buyers would find you for. We will review the pages that should answer them."],
  },
];
