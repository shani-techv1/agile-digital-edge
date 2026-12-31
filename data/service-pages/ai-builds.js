export const aiBuildPages = [
  {
    slug: "ai-agent-development",
    group: "AI and automation",
    updated: "2026-12-31",
    name: "AI Agent Development",
    card: "AI assistants that complete set tasks in your systems, with limits and approval.",
    eyebrow: "Task-focused AI agents",
    h1: "AI Agent Development for Real Business Tasks",
    seoTitle: "AI Agent Development Services | Agile Digital Edge",
    seoDescription:
      "AI agent development for support, sales, research and admin tasks, with clear permissions, human approval, activity logs and testing. Discuss your process.",
    intro:
      "A chatbot answers. An agent does something: it looks up an order, drafts a reply, updates a record or prepares a report. We build agents for one clear job at a time, with limits on what they can touch.",
    cta: "Discuss an AI Agent",
    secondary: ["Is your task suitable?", "#suitable"],
    answer: [
      "What is an AI agent?",
      "An AI agent is software that uses a language model to decide which steps to take, then uses approved tools to complete a task. It might read an email, check a customer record, draft an answer and ask a person to approve it. A useful agent has a narrow purpose, limited permissions, a record of its actions and a clear point where a human takes over.",
    ],
    sections: [
      {
        id: "suitable",
        h: "Is your task suitable for an agent?",
        table: {
          caption: "Which tasks suit an AI agent",
          head: ["The task", "Suitable?", "Why"],
          rows: [
            ["Sort enquiries and draft first replies", "Yes", "Language varies and a person can check the result"],
            ["Collect facts from several documents", "Yes", "Slow for people, and sources can be shown"],
            ["Copy form data into a CRM", "Use [automation](/services/ai-automation)", "The steps are fixed, so AI adds cost and risk"],
            ["Approve refunds or payments", "Only with human approval", "Mistakes cost money"],
            ["Medical, legal or hiring decisions", "Not as the decision maker", "A person must be responsible"],
          ],
        },
      },
      {
        h: "Agents businesses ask us about",
        cards: [
          ["Support assistant", "Finds the order, checks the policy and prepares an answer for your team."],
          ["Sales assistant", "Researches a company, summarizes past contact and drafts a follow-up."],
          ["Document assistant", "Reads incoming files, pulls out details and flags what is missing."],
          ["Reporting assistant", "Gathers numbers from your tools and writes a short weekly summary."],
          ["Internal help desk", "Answers staff questions from your own policies, with links to the source."],
          ["Agency assistant", "Turns client emails into tasks and highlights unclear requests."],
        ],
      },
      {
        h: "Keeping an agent under control",
        list: [
          "Access only to the tools and records the task needs",
          "Read-only first, with changes added after testing",
          "Human approval for messages, money and deletions",
          "A log of each step, tool and result",
          "Limits on spending, time and number of attempts",
          "Protection against instructions hidden in emails or web pages",
          "A simple off switch",
          "A named person responsible for checking its work",
        ],
      },
      {
        h: "How we build one",
        steps: [
          ["Pick one task", "Choose work that is frequent, slow and easy to check."],
          ["Collect examples", "Real past cases, including the awkward ones, become the test set."],
          ["Build a draft-only version", "It prepares work, and a person sends or saves it."],
          ["Measure", "Compare its results with what your team would have done."],
          ["Give it more freedom slowly", "Only for the cases it handles well."],
        ],
      },
      {
        h: "What it costs to run",
        p: [
          "Besides development, there is a usage fee from the AI provider for every task, and it rises with longer documents and more steps. We estimate this from your real examples before you commit. If a simple rule or a normal automation would do the job, it will be cheaper and more predictable, and we will recommend it.",
        ],
      },
    ],
    faqs: [
      { question: "What is the difference between a chatbot and an AI agent?", answer: "A chatbot mainly holds a conversation. An agent can also take steps in other systems, such as checking a record or preparing a document. Some products combine both." },
      { question: "Will an AI agent make mistakes?", answer: "Yes, sometimes. Language models can misunderstand or state something false with confidence. That is why we limit access, test with real cases and keep approval for actions that matter." },
      { question: "Is our data used to train AI models?", answer: "That depends on the provider, product and settings. We check the terms for the service you choose and send only the data the task needs." },
      { question: "Which AI model do you use?", answer: "We compare suitable models on your own examples, looking at quality, cost, speed and data terms. The design should let you change model later." },
    ],
    related: ["ai-automation", "ai-chatbot-development", "ai-integration", "ai-document-processing"],
    articles: ["integrate-ai-into-existing-application", "ai-automation-examples-small-business"],
    closing: ["Describe one task you would hand over", "Tell us how it is done today and how often. We will say whether an agent, an automation or neither makes sense."],
  },
  {
    slug: "ai-integration",
    group: "AI and automation",
    updated: "2026-12-31",
    name: "AI Integration",
    card: "Add AI search, summaries, writing help or sorting to software you already have.",
    eyebrow: "AI inside your existing product",
    h1: "AI Integration for Existing Websites and Software",
    seoTitle: "AI Integration Services for Existing Software | ADE",
    seoDescription:
      "AI integration for websites, apps and business software: smart search, summaries, drafting and sorting added safely to what you already use. Ask us how.",
    intro:
      "You do not need a new system to use AI. We add useful features to the website, app or internal tool you already have, through the services of providers such as OpenAI, Anthropic and Google.",
    cta: "Discuss an AI Feature",
    secondary: ["Features worth adding", "#features"],
    answer: [
      "What is AI integration?",
      "AI integration means connecting an AI model to existing software so it can perform a useful function there. Examples include searching documents by meaning, summarizing long records, drafting replies and sorting incoming requests. The work covers choosing a model, preparing the data, protecting private information, designing the screen, testing the quality of answers and controlling usage costs.",
    ],
    sections: [
      {
        id: "features",
        h: "AI features worth adding",
        cards: [
          ["Search by meaning", "People find the right page or record even when they use different words."],
          ["Summaries", "Long notes, calls or tickets shortened for the next person."],
          ["Drafting", "First versions of replies, descriptions or reports that a person edits."],
          ["Sorting", "Requests grouped by topic, language or urgency."],
          ["Data extraction", "Details pulled from files into fields. See [document processing](/services/ai-document-processing)."],
          ["Questions about your content", "Answers based on your own documents, with links to them."],
        ],
      },
      {
        h: "Start with the problem, not the model",
        p: [
          "\"Add AI\" is not a requirement. \"Support staff spend ten minutes reading old tickets before they reply\" is. The second one can be measured, tested and judged. We ask for a problem like that before we discuss technology.",
          "A feature should also be useful when the AI is wrong or unavailable. If it is not, the design needs more thought.",
        ],
      },
      {
        h: "Ways to connect AI to your data",
        table: {
          caption: "Approaches to using business data with AI",
          head: ["Approach", "How it works", "Good for"],
          rows: [
            ["Instructions only", "The model receives the text and clear directions", "Summaries, drafting and sorting"],
            ["Search first, then answer", "Relevant documents are found and passed to the model", "Questions about policies, products or help pages"],
            ["Tools", "The model requests live data through your API", "Order status, stock and account details"],
            ["Fine-tuning", "A model is adjusted with many examples", "Special formats, once the other options fall short"],
          ],
        },
        after: ["Most business features work well with the first three. Fine-tuning is seldom the right place to begin."],
      },
      {
        h: "Privacy, permissions and cost",
        list: [
          "API keys kept on the server, never in the browser",
          "Private details removed before text is sent, where possible",
          "Search results limited to what that user may already see",
          "Usage limits for each user and each day",
          "Clear labels on content written by AI",
          "An easy way to report a poor answer",
          "Provider terms and data location reviewed",
          "A plan for when the provider is slow or offline",
        ],
      },
      {
        h: "How we introduce a feature safely",
        steps: [
          ["Try it on real examples", "A small test outside your system shows whether the idea works at all."],
          ["Build it for a few users", "Staff or friendly customers use it first."],
          ["Review the answers", "Good and bad results are recorded and used as tests."],
          ["Release and watch", "Quality, cost and actual use are checked before extending it."],
        ],
      },
    ],
    faqs: [
      { question: "Can AI be added to an old system?", answer: "Often, yes, if the system has an API or a database we can read safely. The AI feature can live in a small separate service so the old code changes very little." },
      { question: "Do we need our own AI model?", answer: "Almost never. Existing models reached through an API are enough for most business features and are easier to replace." },
      { question: "How do you stop it from making things up?", answer: "We cannot remove the risk completely. We reduce it by giving the model the right source, asking it to say when it does not know, showing links and testing with real questions." },
      { question: "Can you add AI to WordPress or Shopify?", answer: "Yes. That can be a plugin, an app or a small service beside the site. We check existing tools first, because a ready-made one may be cheaper." },
    ],
    related: ["ai-agent-development", "ai-chatbot-development", "product-engineering", "ai-document-processing"],
    articles: ["integrate-ai-into-existing-application", "custom-ai-chatbot-cost"],
    closing: ["Tell us what takes your users too long", "Describe the screen and the task. We will suggest whether AI would help and how to test it cheaply."],
  },
  {
    slug: "ai-document-processing",
    group: "AI and automation",
    updated: "2026-12-31",
    name: "AI Document Processing",
    card: "Read invoices, forms and emails, extract the details and send them where they belong.",
    eyebrow: "Less retyping",
    h1: "AI Document Processing for Invoices, Forms and Emails",
    seoTitle: "AI Document Processing Services | Agile Digital Edge",
    seoDescription:
      "AI document processing that reads invoices, orders, forms and emails, checks the details and sends them to your system, with staff review for unclear cases.",
    intro:
      "Someone in your business is probably typing details from a PDF into another system right now. We build tools that read the document, check the result and ask a person only when something looks wrong.",
    cta: "Discuss Your Documents",
    secondary: ["See how it works", "#how"],
    answer: [
      "What is AI document processing?",
      "AI document processing uses text recognition and language models to read documents such as invoices, application forms, orders and emails, then turns them into structured data. The details are checked against rules, uncertain items go to a person and approved data moves to an accounting, CRM or order system. It reduces retyping but still needs human review for exceptions.",
    ],
    sections: [
      {
        h: "Documents that suit this well",
        cards: [
          ["Supplier invoices", "Supplier, date, lines, tax and totals, matched with a purchase order."],
          ["Customer orders", "Email or PDF orders turned into draft orders for approval."],
          ["Applications and forms", "Details captured, and missing pages or signatures flagged."],
          ["Delivery and stock papers", "Quantities and references recorded against a shipment."],
          ["Contracts", "Dates, parties and renewal terms listed for a person to confirm."],
          ["Shared inboxes", "Messages sorted by type, with attachments sent to the right place."],
        ],
      },
      {
        id: "how",
        h: "How a document moves through the system",
        steps: [
          ["Arrive", "By email, upload, scan or shared folder."],
          ["Identify", "The system decides what type of document it is."],
          ["Extract", "The needed fields are read, with their place on the page."],
          ["Check", "Totals, dates, duplicates and known suppliers are compared."],
          ["Review", "Unclear items appear beside the original for a person to correct."],
          ["Send", "Approved data goes to your system, and the file is stored."],
        ],
      },
      {
        h: "Why the checks matter more than the reading",
        p: [
          "Modern tools read clean documents well. The trouble comes from a blurred photo, a credit note that looks like an invoice or a total that does not match its lines. A good system catches these with ordinary rules rather than trusting the AI's confidence.",
          "We measure accuracy field by field on your own documents. One headline percentage can hide the fact that the most important field is the weakest.",
        ],
      },
      {
        h: "What to decide before starting",
        table: {
          caption: "Decisions for a document processing project",
          head: ["Decision", "Why it matters"],
          rows: [
            ["Which document type comes first", "One type done well beats five done badly"],
            ["Which fields are essential", "Every extra field needs checking"],
            ["Who reviews exceptions", "Without an owner, a queue builds up"],
            ["Which system receives the data", "Its import options shape the project"],
            ["How long files are kept", "Privacy and tax rules may apply"],
          ],
        },
      },
      {
        h: "Is it worth it for your volume?",
        p: [
          "Count how many documents arrive each month and how long each one takes. If the answer is twenty a month, better templates or an accounting tool's built-in feature may be enough. If it is hundreds, or errors are costly, a custom process can pay for itself. We go through this sum with you before proposing a build.",
        ],
      },
    ],
    faqs: [
      { question: "Can it read handwriting?", answer: "Sometimes. Clear block letters on a form work better than notes. We test your real samples before promising anything." },
      { question: "How accurate is it?", answer: "It depends on the quality and variety of your documents. We test on a sample of yours and share results for each field, including the failures." },
      { question: "Is it safe for confidential documents?", answer: "It can be, with the right provider terms, access limits, storage rules and logs. Some documents may need to stay within a certain country or system, so tell us about those rules early." },
      { question: "Will it work with our accounting software?", answer: "Usually, if it has an API or can import a file. Check first whether it already offers invoice capture that covers your needs." },
    ],
    related: ["ai-automation", "ai-agent-development", "ai-integration", "workflow-automation-n8n-zapier-make"],
    articles: ["ai-automation-examples-small-business", "integrate-ai-into-existing-application"],
    closing: ["Tell us which document wastes the most time", "Give us the type, the monthly number and where the data goes. Please do not send confidential files in the first message."],
  },
  {
    slug: "workflow-automation-n8n-zapier-make",
    group: "AI and automation",
    updated: "2026-12-31",
    name: "n8n, Zapier and Make Automation",
    card: "Connect your everyday tools so information moves without copy and paste.",
    eyebrow: "Workflow automation",
    h1: "Workflow Automation With n8n, Zapier and Make",
    seoTitle: "n8n, Zapier & Make Automation Services | ADE",
    seoDescription:
      "Workflow automation with n8n, Zapier and Make: connect forms, CRM, email and spreadsheets, with error alerts, notes and accounts you own. Get started.",
    intro:
      "Your tools can pass work to each other without anyone copying and pasting. We choose the right platform, build the workflow and make sure somebody is told when it fails.",
    cta: "Automate a Workflow",
    secondary: ["Which tool to choose", "#choose"],
    answer: [
      "What are n8n, Zapier and Make used for?",
      "n8n, Zapier and Make connect business applications so that an event in one starts actions in others. A new website enquiry can create a CRM record, notify a salesperson and send a confirmation, for example. Zapier is the easiest to begin with, Make gives more visual control over complex steps, and n8n can be hosted on your own server and extended with code.",
    ],
    sections: [
      {
        id: "choose",
        h: "n8n, Zapier or Make?",
        table: {
          caption: "n8n, Zapier and Make compared",
          head: ["", "Zapier", "Make", "n8n"],
          rows: [
            ["Easiest for", "Simple connections and non-technical teams", "Branching steps shown visually", "Technical teams and custom logic"],
            ["Hosting", "Their cloud", "Their cloud", "Their cloud or your own server"],
            ["Pricing depends on", "Tasks used", "Operations or credits used", "Workflow runs, or your own server costs"],
            ["Custom code", "Limited", "Some", "Strong"],
            ["Main caution", "Cost grows with volume", "Complex scenarios need care", "Self-hosting needs updates and backups"],
          ],
        },
        after: ["Plans change often, so we compare current prices against your expected volume before you subscribe."],
      },
      {
        h: "Workflows that save time quickly",
        cards: [
          ["New enquiries", "Form to CRM, a notice to the right person and a reminder if nobody replies."],
          ["New customers", "Folders, welcome email, tasks and invoice draft created together."],
          ["Orders", "Shop orders sent to accounting, delivery and stock sheets."],
          ["Reporting", "Weekly numbers collected and sent without anyone building a table."],
          ["Content", "Approved posts moved from a planning board to your publishing tool."],
          ["AI steps", "Messages summarized or sorted, with a person approving the result."],
        ],
      },
      {
        h: "Why automations fail quietly",
        p: [
          "Most workflows are built for the day everything goes right. Then a password expires, a column is renamed or the same message arrives twice. Nobody notices until a customer complains.",
          "We build for the bad days: retries, duplicate checks, an alert with a readable message and a place where failed items wait. If you already have a broken workflow, see [automation troubleshooting](/ai-project-rescue/automation-troubleshooting).",
        ],
      },
      {
        h: "What you receive",
        list: [
          "Workflows in accounts your business owns",
          "Clear names for each step",
          "Separate connections with limited access",
          "Error alerts sent to a named person",
          "A test record showing that it works",
          "A one-page note explaining what runs and when",
          "Advice on monthly usage",
          "A short handover call",
        ],
      },
      {
        h: "When a no-code tool is the wrong choice",
        p: [
          "Very high volumes, strict security rules or logic with dozens of branches can become slow and expensive on these platforms. At that point a small custom service is easier to test and cheaper to run. We can build that too, and will tell you when you are close to the line.",
        ],
      },
    ],
    faqs: [
      { question: "Which tool is cheapest?", answer: "It depends on volume. Zapier can be cheapest in staff time for a few simple tasks. A self-hosted n8n can be cheaper at volume, but the server needs looking after." },
      { question: "Can you fix a workflow somebody else built?", answer: "Yes. We review its history, connections and errors, repair it and add alerts. If it is too tangled, we rebuild it in smaller parts." },
      { question: "Is it safe to connect our accounts?", answer: "It can be, with separate logins, limited permissions and care over which data passes through. We avoid sending sensitive data to tools that do not need it." },
      { question: "Can we change the workflow ourselves?", answer: "Yes. Simple changes are easy with the notes we leave. We suggest testing on a copy first." },
    ],
    related: ["ai-automation", "crm-integration-automation", "ai-agent-development", "ai-document-processing"],
    articles: ["why-ai-automation-keeps-failing", "ai-workflow-automation-digital-agencies"],
    closing: ["Tell us about one repeated task", "List the tools involved and what gets copied between them. That is enough for us to suggest a workflow."],
  },
  {
    slug: "crm-integration-automation",
    group: "AI and automation",
    updated: "2026-12-31",
    name: "CRM Integration and Automation",
    card: "Connect HubSpot, Salesforce or Zoho with your website, email and sales process.",
    eyebrow: "HubSpot, Salesforce and Zoho",
    h1: "CRM Integration and Automation Services",
    seoTitle: "CRM Integration & Automation Services | ADE",
    seoDescription:
      "CRM integration and automation for HubSpot, Salesforce and Zoho: website forms, lead routing, follow-ups, clean data and reports your team can trust.",
    intro:
      "A CRM only helps if the information in it is complete and current. We connect it to your website, store and email, then automate the small steps salespeople forget on a busy day.",
    cta: "Discuss Your CRM",
    secondary: ["Fix the data first", "#data"],
    answer: [
      "What is CRM integration?",
      "CRM integration connects your customer database with the other tools your business uses, such as website forms, email, online stores, calendars and accounting. New enquiries and changes then appear in the right record automatically. Good integration decides which system owns each piece of information, prevents duplicates, respects marketing consent and alerts someone when a connection fails.",
    ],
    sections: [
      {
        h: "What we connect and automate",
        cards: [
          ["Website forms", "Each enquiry creates or updates a contact, with the page and source recorded."],
          ["Lead routing", "Requests assigned by country, service or workload, with a reminder if they wait too long."],
          ["Follow-ups", "Tasks and emails created when a deal changes stage."],
          ["Online stores", "Customers and orders from Shopify or WooCommerce visible to sales and support."],
          ["Accounting", "Won deals passed to invoicing without retyping."],
          ["Reports", "Pipeline and source reports built on fields people really fill in."],
        ],
      },
      {
        id: "data",
        h: "Fix the data before you automate it",
        p: [
          "Automation makes bad data travel faster. Duplicates, five spellings of the same country and empty lead sources will spoil any report. We agree the fields you truly need, merge duplicates and set simple rules for new records before connecting anything.",
        ],
      },
      {
        h: "Which system should be in charge?",
        table: {
          caption: "Deciding which system owns customer data",
          head: ["Information", "Usual owner", "Others should"],
          rows: [
            ["Contact details", "CRM", "Read them, or suggest changes"],
            ["Orders and refunds", "Online store", "Show a summary"],
            ["Invoices and payments", "Accounting", "Show the status only"],
            ["Marketing consent", "One agreed place", "Follow it without exception"],
            ["Support history", "Help desk", "Link to it"],
          ],
        },
      },
      {
        h: "How we work on a live CRM",
        steps: [
          ["Watch", "See how salespeople use it now, including the workarounds."],
          ["Simplify", "Remove unused fields, stages and old automations."],
          ["Connect", "Build in a test account where the plan allows it."],
          ["Release to a few people", "Fix what annoys them before everyone gets it."],
          ["Document", "Write down each automation and who owns it."],
        ],
      },
      {
        h: "Signs your CRM needs attention",
        list: [
          "Salespeople keep their own spreadsheets",
          "The same person receives two different emails",
          "Nobody knows where new enquiries come from",
          "Deals sit in one stage for months",
          "An old automation runs and nobody knows why",
          "Reports are corrected by hand before meetings",
        ],
      },
    ],
    faqs: [
      { question: "Which CRMs do you work with?", answer: "Mainly HubSpot, Salesforce and Zoho. If you use another, tell us which one. A good API is usually the deciding factor." },
      { question: "Can you help us choose a CRM?", answer: "Yes. We look at team size, sales process, other tools and yearly cost. A small team often needs a simpler product than it expects." },
      { question: "Can you move us from one CRM to another?", answer: "Yes. Contacts, companies and deals normally move well. Email history and attachments depend on both products, so we test them early." },
      { question: "Can AI be used with our CRM?", answer: "It can summarize calls, draft follow-ups and sort enquiries. We suggest adding it after the data is clean, with a person checking what customers receive." },
    ],
    related: ["workflow-automation-n8n-zapier-make", "ai-automation", "web-development", "ai-integration"],
    articles: ["ai-automation-examples-small-business", "ai-workflow-automation-digital-agencies"],
    closing: ["Tell us which CRM you use", "Describe the step that is done by hand today. We will suggest the simplest way to remove it."],
  },
];
