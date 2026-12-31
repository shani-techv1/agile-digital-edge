export const growthPages = [
  {
    slug: "ai-website-seo",
    start: { project: "seo", problem: "not-on-google" },
    name: "SEO for AI-Built Websites",
    card: "Find out why an AI-generated website is not indexed or ranking, and fix the technical cause.",
    eyebrow: "Technical SEO for AI-built sites",
    h1: "AI-Built Website Not Showing on Google?",
    seoTitle: "SEO for AI-Generated Websites Not Ranking on Google",
    seoDescription:
      "Is your AI-built website missing from Google? We check crawling, JavaScript rendering, indexing, page titles and content, then fix what blocks your pages.",
    intro:
      "Your website is live, but searches do not find it. First we check whether Google can reach, read and index each page. Only then does it make sense to talk about keywords.",
    cta: "Check My Website",
    answer: [
      "Why is my AI-generated website not on Google?",
      "Google does not reject a site because AI helped build it. Usual reasons are that the site is new, pages carry a noindex tag, important text appears only after scripts run, every page shares one title, or the content adds little that is new. Google Search Console shows which of these applies.",
    ],
    sections: [
      {
        h: "Three different problems",
        table: {
          caption: "How to tell indexing, ranking and click problems apart",
          head: ["What Search Console shows", "What it means", "Where to work"],
          rows: [
            ["The page is not indexed", "Google has not stored the page, so it cannot appear", "Crawling, noindex tags, duplicates, rendering"],
            ["The page is indexed with few impressions", "Google knows it but rarely shows it", "Topic, depth, internal links, competition"],
            ["Many impressions, few clicks", "People see it and choose another result", "Title, description, position and match with the search"],
          ],
        },
      },
      {
        h: "What AI builders often leave out",
        cards: [
          ["Text that needs JavaScript", "Many AI-built apps send an almost empty page and fill it in the browser. Google can process JavaScript, but it adds a step where things can fail. Other crawlers may read only the first response."],
          ["One title for every page", "Single-page apps often keep the same title and description everywhere, so Google cannot tell the pages apart."],
          ["Errors that look like pages", "A missing page shows a friendly message but still reports success. Google calls this a soft 404."],
          ["Links that are not links", "Buttons that change the screen with a script give crawlers no address to follow."],
          ["A leftover noindex", "The setting that hid your draft can stay on after launch."],
          ["Test addresses in the index", "Preview links and your real domain may both be open, which splits signals between copies."],
        ],
        after: ["Google explains the technical side in its [JavaScript SEO guide](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)."],
      },
      {
        h: "Check it in fifteen minutes",
        steps: [
          ["Add the site to Google Search Console", "It is Google's own free tool and shows how it sees your pages."],
          ["Inspect your home page and one service page", "Use the URL Inspection tool, run a live test and open the rendered page. Look for your main text."],
          ["View the page source", "If your headline is not there, the page depends on JavaScript."],
          ["Open an address that does not exist", "Try yourdomain.com/test-page-123. It should return a 404 status."],
          ["Compare page titles", "Each important page needs its own title that says what it offers."],
        ],
      },
      {
        h: "How we help",
        list: ["Check crawling, rendering and indexing page by page", "Add server rendering or prerendering where it is needed", "Give each page a proper title, address and canonical tag", "Create a correct sitemap and internal links", "Fix speed and mobile problems on key pages", "Point out pages to improve, merge or remove", "Set up measurement so you can see progress"],
        after: ["This work overlaps with our wider [technical SEO service](/services/technical-seo). For visibility in AI answers, see [AEO and GEO](/services/aeo-geo)."],
      },
      {
        h: "What SEO cannot promise",
        p: [
          "Nobody can guarantee a position on Google, and new sites need time. Google may also choose not to index a page that is technically fine.",
          "We can remove what blocks your pages, make them more useful and show you the data. You will see which work we recommend first and why.",
        ],
      },
      {
        h: "What to prepare",
        list: ["Your website address", "The tool it was made with", "Two or three searches you want to be found for", "Countries or towns you serve", "Search Console access by invitation, if you have it"],
      },
    ],
    faqs: [
      { question: "Does Google penalise AI-generated websites?", answer: "Not for using AI. Google's guidance looks at the purpose and quality of content. Publishing many pages with little value to influence rankings breaks its spam policies, whether people or AI wrote them." },
      { question: "How long does Google take to index a new website?", answer: "It can take from days to weeks, and Google does not promise to index every page. A sitemap, internal links and useful pages help Google find and understand the site." },
      { question: "Can a website made with Lovable or Bolt rank?", answer: "Yes. The question is what the site sends to search engines. If the main text appears only after scripts run, we may recommend prerendering or server rendering for the public pages." },
      { question: "My pages are indexed but get no visitors. What next?", answer: "Look at impressions in Search Console. If there are few, the topic may be too competitive or the page too thin. If there are many, work on the title and on whether the page answers that search." },
    ],
    related: ["/ai-project-rescue/ai-content-optimisation", "technical-seo", "aeo-geo", "/services/seo"],
    articles: ["ai-generated-website-not-ranking-google", "common-problems-ai-generated-websites-apps", "ai-website-builder-vs-professional-developer"],
    closing: ["Find out what Google sees", "Send us your address and the search you expected to appear for. We will suggest what to check first."],
  },
  {
    slug: "ai-content-optimisation",
    start: { project: "content", problem: "ai-content" },
    name: "AI Content Optimisation",
    card: "Edit AI-written pages and articles so they are accurate, specific and worth reading.",
    eyebrow: "Editing for AI-written content",
    h1: "Make Your AI Content Worth Reading",
    seoTitle: "AI Content Optimisation: Edit, Verify and Improve",
    seoDescription:
      "Editors who check facts, cut repetition and add your real experience to AI-written pages and articles, so readers and search engines find something useful.",
    intro:
      "AI gave you twenty articles, and they all sound alike. We decide which are worth keeping, check the facts and add what only your business knows.",
    cta: "Improve My Content",
    answer: [
      "How do you improve AI-generated content?",
      "Start by deciding whether the page deserves to exist. Then check each claim, remove filler and add details that a model cannot know: your process, prices, photos, results and mistakes. Merge pages that answer the same question. Swapping words to sound human does not help if the page still says nothing new.",
    ],
    sections: [
      {
        h: "Why AI articles get no traffic",
        cards: [
          ["They repeat what already ranks", "A model summarises common knowledge. If ten sites say it, the eleventh copy adds little."],
          ["They answer nobody's question", "The topic came from a prompt, not from customers or search data."],
          ["They compete with each other", "Five posts target almost the same search, so none becomes the clear answer."],
          ["They cannot be trusted yet", "Statistics have no source, quotes cannot be found, and product details are out of date."],
        ],
        after: ["Google allows AI-assisted content. Its [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) target many pages made mainly to influence rankings with little value for readers."],
      },
      {
        h: "Keep, combine or remove",
        table: {
          caption: "How to decide what to do with each AI-written page",
          head: ["Decision", "When it fits", "What happens next"],
          rows: [
            ["Improve", "The topic matters to customers and you know something about it", "Check, rewrite and add your own evidence"],
            ["Combine", "Several pages answer one question", "Build one strong page and redirect the others to it"],
            ["Remove", "It has no readers, no links and no link to your business", "Take it down and return a proper 'gone' or 'not found' status"],
            ["Leave", "It is accurate and does its job", "Check it again in a few months"],
          ],
        },
      },
      {
        h: "Edit one page this way",
        steps: [
          ["Write the question at the top", "If you cannot name the question the page answers, stop here."],
          ["Answer it in the first few lines", "Give a complete short answer, then explain."],
          ["Mark every fact", "Find the original source for each number, law, price and quote. Delete those you cannot confirm."],
          ["Add three things from your own work", "Use a photo, a real example, a price range you charge or a mistake to avoid."],
          ["Delete sentences that fit any company", "If a competitor could publish it unchanged, it does not help you."],
          ["Give it to someone who knows the subject", "Topics such as health, money and law need a qualified reviewer."],
        ],
      },
      {
        h: "What we do",
        list: ["Review your existing pages with search data", "Group overlapping topics and plan redirects", "Check facts and record the sources", "Interview you or your team for real detail", "Rewrite in a voice that fits your business", "Improve titles, headings and internal links", "Leave a simple checklist for future AI drafts"],
        after: ["Need new material rather than repairs? See [content creation](/services/content-creation)."],
      },
      {
        h: "What we need from you",
        p: ["Editors can improve clarity and check public facts. They cannot invent your experience. The best results come from a short talk with the person who does the work."],
        list: ["Links to the pages or a folder with the drafts", "Search Console access by invitation, if you have it", "Questions customers often ask you", "Claims you are allowed to make, and any you must avoid"],
      },
    ],
    faqs: [
      { question: "Will Google know that my content was written by AI?", answer: "That is the wrong test. Google says it rewards helpful, reliable content however it is made. Ask whether a reader learns something here that they could not get from the first three results." },
      { question: "Do you make AI text pass AI detectors?", answer: "No. Detectors make mistakes, and passing one does not make a page useful. We edit for accuracy, clarity and real value." },
      { question: "Should I delete all my AI articles?", answer: "Not without checking. Look at visits, links and relevance first. Some pages can be improved or merged, and deleting them in one go can lose useful traffic." },
      { question: "Can I keep using AI to write?", answer: "Yes. It is useful for outlines, summaries and first drafts. Keep a person responsible for the topic, the facts and the final version." },
    ],
    related: ["/ai-project-rescue/ai-website-seo", "content-creation", "aeo-geo", "/services/seo"],
    articles: ["ai-generated-website-not-ranking-google", "common-problems-ai-generated-websites-apps"],
    closing: ["Turn drafts into pages people use", "Send a link to one article that should be doing better. We will tell you what we would change first."],
  },
  {
    slug: "automation-troubleshooting",
    start: { project: "automation", problem: "workflow-failing" },
    name: "Automation Troubleshooting",
    card: "Repair n8n, Zapier and Make workflows that stop, repeat or pass on the wrong data.",
    eyebrow: "n8n, Zapier and Make",
    h1: "Fix the Automation That Keeps Failing",
    seoTitle: "Automation Troubleshooting for n8n, Zapier and Make",
    seoDescription:
      "Workflow stopped, repeating or sending wrong data? We trace n8n, Zapier and Make failures, repair connections and AI steps, and add alerts you will see.",
    intro:
      "Yesterday the workflow ran. Today leads are missing, or one customer received the same email six times. We find the step that failed, repair it and help you recover what was missed.",
    cta: "Fix My Automation",
    answer: [
      "Why did my automation stop working?",
      "The most common reasons are an expired connection, a changed field in one of the apps, a limit on requests, or data the workflow did not expect. Open the run history and look for the first failed step. If there is no failed run, the trigger never fired, so check the trigger and whether the workflow is switched on.",
    ],
    sections: [
      {
        h: "What the run history tells you",
        table: {
          caption: "Workflow symptoms and where to look",
          head: ["Run history", "Likely cause", "First check"],
          rows: [
            ["No runs at all", "Trigger, schedule or webhook address", "Is it switched on, and is the sending app using the live address?"],
            ["It fails at one app", "Expired login, removed permission or renamed field", "Reconnect the account, then load the fields again"],
            ["It fails now and then", "Request limits, slow replies or unusual data", "Compare one good run with one failed run"],
            ["It succeeds, but the result is wrong", "Field mapping, filters, dates or an AI step", "Follow a single record through each step"],
            ["The same action happens twice", "Repeated trigger or a manual replay", "Look for a unique ID and check it before acting"],
          ],
        },
      },
      {
        h: "Things that differ by tool",
        cards: [
          ["n8n", "A webhook has a test address and a live address. If the other app still calls the test one, live events are lost. n8n can also start a separate [error workflow](https://docs.n8n.io/build/flow-logic/handle-errors-gracefully) when a run fails."],
          ["Zapier", "A step with an expired connection cannot be replayed until you reconnect the app. Zapier can also [turn off a Zap](https://help.zapier.com/hc/en-us/articles/8496037690637-Troubleshoot-errors-in-Zapier) that fails again and again."],
          ["Make", "A scenario can be switched off after several errors in a row. Runs saved as incomplete can hold back later runs when [sequential processing](https://help.make.com/scenario-settings) is on."],
        ],
      },
      {
        h: "Before you press replay",
        p: ["Replaying a run can repeat everything after the failed step. Think about what already happened."],
        steps: [
          ["Pause the workflow if it does harm", "Stop it first if it sends messages, charges cards or changes stock."],
          ["List what was completed", "Check the other apps, not only the run history."],
          ["Test with one safe record", "Use your own email address or a test customer."],
          ["Recover in small groups", "Run five records, check them, then continue."],
        ],
      },
      {
        h: "When an AI step is involved",
        p: [
          "A language model can return a different shape of answer from one run to the next. The workflow then fails, or worse, passes nonsense to your CRM.",
          "We ask for a fixed format, check the answer before using it and send doubtful cases to a person. An AI step should not send money, delete records or make promises to customers without approval.",
        ],
      },
      {
        h: "How we repair and protect workflows",
        list: ["Trace one record from start to finish", "Repair connections, mapping and filters", "Add checks that prevent double actions", "Retry short outages and stop on real errors", "Send failure alerts to a person", "Document what the workflow does and which accounts it uses"],
        after: ["Planning something new? Read about [AI automation](/services/ai-automation). If a workflow has outgrown the tool, we can compare it with a small custom service."],
      },
      {
        h: "What to prepare",
        list: ["What should happen, from the first event to the last", "When it last worked and what changed since", "A screenshot of the failed step with customer data hidden", "How many records run each day", "Which actions would cause harm if repeated"],
        after: ["Invite us to the workspace if your plan allows it, or export the workflow without credentials. We are independent of n8n, Zapier and Make."],
      },
    ],
    faqs: [
      { question: "Can you recover leads that were missed?", answer: "Often, if the original records still exist in the form, inbox or source app, or in the run history. We compare the source with the destination, then add only what is missing." },
      { question: "Can you work without seeing our customer data?", answer: "Usually for part of the work. We can test with sample records and hidden values. Some faults appear only with real data, and we would agree access and limits with you first." },
      { question: "Can you finish a workflow I built with ChatGPT's help?", answer: "Yes. Send the export without credentials and describe what should happen. We check the logic, test each branch and add error handling." },
      { question: "Should we move from Zapier to n8n or Make?", answer: "Only if it solves a real problem such as cost at your volume, missing features or control over hosting. Moving means rebuilding and testing each workflow, so a repair is often the better first step." },
    ],
    related: ["ai-automation", "ai-chatbot-development", "/ai-project-rescue/ai-generated-code-fixing", "/ai-project-rescue/app-completion"],
    articles: ["why-ai-automation-keeps-failing"],
    closing: ["Tell us where the data stops", "Describe what should happen and what you see instead. One failed example is enough to start."],
  },
];
