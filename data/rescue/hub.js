import { explainLink } from "./options";

export const hub = {
  name: "AI Project Rescue",
  path: "/ai-project-rescue",
  updated: "2026-12-30",
  seoTitle: "AI Project Rescue: Finish Your AI-Built App or Website",
  seoDescription:
    "Stuck with a website, app, store or automation you built with AI? Our developers review, repair, complete and launch it. Explain the problem in your own words.",
  card: "Help to fix, finish and launch websites, apps, stores and automations started with AI tools.",
  eyebrow: "Human Expertise for AI-Built Projects",
  h1: "Built Something With AI? Let's Get It Working.",
  intro:
    "Whether you're building a website, application, ecommerce store or business automation, our developers and digital specialists can help you solve technical problems, complete unfinished work and prepare your project for launch.",
  microcopy: "No technical knowledge required. Tell us what's happening in your own words.",
};

export const examples = [
  "I built my app with Lovable, but login isn't working.",
  "ChatGPT generated my website, but I can't publish it.",
  "My Shopify store works, but checkout is failing.",
  "I created SEO content with AI, but I'm getting no traffic.",
  "My application works locally but fails on deployment.",
];

export const quickStarts = [
  ["Website", explainLink({ project: "website" })],
  ["App", explainLink({ project: "web-app" })],
  ["Online store", explainLink({ project: "store" })],
  ["Google ranking", explainLink({ project: "seo" })],
  ["Automation", explainLink({ project: "automation" })],
];

export const situations = [
  {
    says: "I've built 80% of my application, but I can't finish it.",
    reply: "The last part is often login, payments, permissions and hosting. We list what is left and complete it with you.",
    href: explainLink({ project: "web-app", problem: "finish-app" }),
  },
  {
    says: "My AI tool keeps giving me the same error.",
    reply: "Repeated fixes usually treat the symptom. A developer reads the error, the code and the data together.",
    href: explainLink({ project: "web-app", problem: "code-errors" }),
  },
  {
    says: "The website looks good, but nothing happens when I click.",
    reply: "The design may be there without the working part behind it. We connect buttons and forms to something real.",
    href: explainLink({ project: "website", problem: "contact-form" }),
  },
  {
    says: "My website is live, but customers can't find it on Google.",
    reply: "We check whether Google can read and index your pages before anyone touches keywords.",
    href: explainLink({ project: "seo", problem: "not-on-google" }),
  },
  {
    says: "I created my online store, but I'm unable to accept payments.",
    reply: "Account checks, test mode and currency settings all block payments. We trace which one applies to you.",
    href: explainLink({ project: "store", problem: "payment-integration" }),
  },
  {
    says: "I don't understand the code that AI generated.",
    reply: "We explain what each part does in plain language, what is safe to keep and what needs attention.",
    href: explainLink({ project: "web-app", problem: "code-review" }),
  },
  {
    says: "I need someone to review my project before launching.",
    reply: "We look at access rules, exposed keys, payments, backups and errors before your customers find them.",
    href: explainLink({ project: "other", problem: "code-review" }),
  },
];

export const helpAreas = [
  ["Code and features", [
    ["AI-Generated Code Fixing", "Find the cause of errors and repair them without breaking the rest.", "/ai-project-rescue/ai-generated-code-fixing"],
    ["Frontend Development", "Fix layouts, forms, navigation and mobile screens.", "/ai-project-rescue/website-completion"],
    ["Backend Development", "Add the server logic that prototypes often leave out.", "/ai-project-rescue/app-completion"],
    ["Database Integration", "Connect Supabase, Firebase, PostgreSQL or MySQL, with proper access rules.", "/ai-project-rescue/app-completion"],
    ["Authentication", "Repair sign-up, login, password resets and user roles.", "/ai-project-rescue/lovable-development-help"],
    ["API Integration", "Connect your project to other services and handle their errors.", "/ai-project-rescue/ai-generated-code-fixing"],
  ]],
  ["Finishing and launching", [
    ["Website Completion", "Take a half-finished site to a working, published one.", "/ai-project-rescue/website-completion"],
    ["Application Completion", "Turn a prototype into something real users can rely on.", "/ai-project-rescue/app-completion"],
    ["Hosting and Deployment", "Publish the project, connect the domain and fix failed builds.", "/ai-project-rescue/website-deployment-help"],
    ["Payment Gateway Integration", "Set up payments, confirmations and refunds, then test them.", "/ai-project-rescue/app-completion"],
    ["Ecommerce Support", "Fix checkout, shipping, products and theme problems.", "/services/shopify-development"],
    ["Workflow Automation", "Repair n8n, Zapier and Make workflows that fail or send wrong data.", "/ai-project-rescue/automation-troubleshooting"],
  ]],
  ["Visibility and upkeep", [
    ["Technical SEO", "Help Google crawl, render and index an AI-built website.", "/ai-project-rescue/ai-website-seo"],
    ["AI Content Improvement", "Check facts, add your experience and cut repetition.", "/ai-project-rescue/ai-content-optimisation"],
    ["Website Performance", "Find what slows the page down and fix that first.", "/services/website-maintenance"],
    ["Project Maintenance", "Keep code, packages and backups in order after launch.", "/services/website-maintenance"],
  ]],
];

export const toolGroups = [
  ["AI Coding Tools", "ChatGPT, Claude, Claude Code, Cursor, Lovable, Bolt.new, Replit, Vercel v0, Google Gemini, Google AI Studio, GitHub Copilot, Windsurf"],
  ["Website Builders", "WordPress, Elementor, Webflow, Wix, Framer"],
  ["No-Code Platforms", "Bubble, FlutterFlow"],
  ["Ecommerce Platforms", "Shopify, WooCommerce, BigCommerce"],
  ["Backend Platforms", "Firebase, Supabase, Node.js, PostgreSQL, MySQL"],
  ["Automation Platforms", "n8n, Zapier, Make"],
  ["Development Frameworks", "React, Next.js, Flutter, React Native"],
];

export const steps = [
  ["Tell us where you're stuck", "Describe the problem, choose the tools you used and add a link if you have one."],
  ["Discuss your project with a specialist", "We ask what the project should do, what already works and what matters most to you."],
  ["Receive a recommended approach, scope and estimate", "You see what we would keep, what we would change and what it would cost before any work begins."],
  ["Approve the plan and we help complete it", "We work on a copy, show you progress and hand over the finished code and accounts."],
];

export const restart = [
  "Usually not from zero. Most projects contain something worth keeping: the design, the content, the page structure, the database or simply a clear idea of what the product should do.",
  "Some parts may need to be rebuilt. Typical reasons are missing access rules, a database that cannot hold the real data, or code that nobody can change safely. We only know after looking, and we tell you the reason for each part.",
  "We also tell you when repair is the poorer choice. If fixing would cost more than a clean version, you will hear that before you approve anything. Not every project can be repaired.",
];

export const waysToWork = [
  {
    title: "Technical Consultation",
    text: "For when you need a clear explanation or a second opinion before you decide.",
    get: "You leave with: what is likely wrong, your options and what to do first.",
    cta: ["Discuss My Issue", explainLink()],
  },
  {
    title: "Specific Issue Resolution",
    text: "For one defined problem, such as a failed deployment, a broken form or a login error.",
    get: "You receive: a scope for that issue, the fix and a short note on the cause.",
    cta: ["Request an Estimate", explainLink()],
  },
  {
    title: "Project Completion",
    text: "For a website, app, store or automation that needs several pieces finished before launch.",
    get: "You receive: a list of remaining work in stages, with an estimate for each stage.",
    cta: ["Request an Estimate", explainLink()],
  },
  {
    title: "Ongoing Technical Support",
    text: "For when your project is live and you want someone to look after it and add to it.",
    get: "You receive: agreed support hours, updates, backups and a person who knows your code.",
    cta: null,
  },
];

export const hubFaqs = [
  { question: "Can a developer finish an app I built with AI?", answer: "Yes, in most cases. A developer needs access to the code or the builder project, a description of what the app should do and a list of what does not work. They check the existing code first, then agree the remaining work with you. Some parts may need replacing, but that is decided after a review." },
  { question: "Can someone fix code generated by ChatGPT?", answer: "Yes. Code from ChatGPT is ordinary code in a normal programming language, so a developer can read, test and repair it. It helps to share the full files, the exact error message and what you asked for, because snippets from a long chat often come from different versions." },
  { question: "Who can help me complete a Lovable application?", answer: "A developer who knows React and the backend your Lovable app uses, often Supabase. Agile Digital Edge, a software development and digital services company, can work from the code that Lovable syncs to GitHub. We are independent of Lovable." },
  { question: "Can I hire a developer to review my AI-generated website?", answer: "Yes. A review covers how the site is built, forms, mobile layout, speed, security basics and whether Google can index it. You receive a list of problems in order of importance, so you can fix them yourself, use your AI tool or ask us to do the work." },
  { question: "Can an AI-built MVP become a production-ready application?", answer: "Often, yes. The usual gaps are access rules, error handling, payments, backups, tests and monitoring. A review shows which parts of the prototype can carry real users and which should be rebuilt before launch." },
  { question: "How much does it cost to finish an AI-generated website?", answer: "It depends on what is missing. One broken form is a small job, while accounts, payments and a content system are a larger one. The state of the code, the number of integrations and the access you can provide also matter. We give a written estimate after we understand the project." },
  { question: "Do I need to rebuild my AI-generated application?", answer: "Not usually all of it. Designs, content and working screens can often stay. Rebuilding makes sense where the data structure is wrong, the app is unsafe or every change breaks something else. We explain the reason for each part we would replace." },
  { question: "Can someone help me deploy a website created with AI?", answer: "Yes. We can export or connect the code, choose hosting that fits it, set the environment variables, connect the domain and test the published version. Most failed deployments come from missing settings, build errors or hosting that does not suit the project." },
  { question: "Can an agency improve SEO for an AI-generated website?", answer: "Yes. The work normally starts with whether Google can crawl, render and index the pages, then covers titles, structure, internal links, speed and content quality. No agency can guarantee a ranking, but technical blocks and weak pages can be fixed." },
  { question: "Is it possible to connect a backend to an AI-built frontend?", answer: "Yes. A developer defines what data the screens need, creates or connects the database and API, adds login and permissions, then replaces the sample data in the interface. The existing design can usually stay." },
  { question: "Can a developer work with my existing AI-generated code?", answer: "Yes. We begin with a copy of your code, get it running and record what works before changing anything. If the code came from a builder, we check what can be exported and what stays on the platform." },
  { question: "What information should I share before booking a consultation?", answer: "Share what you are building, the tools you used, what you expected and what happens instead. A public link, the error message and screenshots help. Please leave out passwords, API keys, payment details and customer data." },
  { question: "Do I need technical knowledge to get assistance?", answer: "No. Describe what you see on the screen in your own words. We ask for technical details only when we need them, and explain how to find them." },
  { question: "Can Agile Digital Edge take over an unfinished project?", answer: "Yes. Agile Digital Edge is a software development and digital services company that helps assess, repair, complete and launch AI-assisted projects. We also take over projects started by another developer. You need the right to use the code and access to the accounts it depends on." },
];
