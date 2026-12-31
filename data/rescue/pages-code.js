export const codePages = [
  {
    slug: "ai-generated-code-fixing",
    start: { project: "web-app", problem: "code-errors" },
    name: "AI-Generated Code Fixing",
    card: "Find the real cause of errors in ChatGPT, Copilot, Gemini and other AI-written code.",
    eyebrow: "Code review and repair",
    h1: "Fix AI-Generated Code Without Starting Over",
    seoTitle: "Fix AI-Generated Code: Review and Repair by Developers",
    seoDescription:
      "Developers who review and repair code from ChatGPT, Copilot, Gemini and vibe coding tools. We find the cause, fix it safely and explain what changed.",
    intro:
      "Your AI tool wrote code that nearly works. Now every fix creates another error. We read the project as a whole, find what is really failing and repair it in small steps you can check.",
    cta: "Show Us the Problem",
    answer: [
      "Can a developer fix code written by AI?",
      "Yes. AI-generated code is normal code, so a developer can run it, test it and change it. The first job is to find out what the code is supposed to do and what it does now. Most repairs then come down to a few causes: mixed versions, missing error handling, wrong data or settings that differ between machines.",
    ],
    sections: [
      {
        h: "Why the same error keeps coming back",
        p: ["A chat assistant answers the message you paste. It may not see the other files, your database or the change it suggested an hour ago. So it can remove the error message and leave the cause in place."],
        cards: [
          ["Mixed versions", "One answer uses an older version of a library and the next uses a newer one. Each piece looks right, but they do not fit together."],
          ["Copied logic", "The same rule is written in four places. You fix one, and the other three still behave the old way."],
          ["Hidden failures", "The code catches an error and says nothing. The screen looks fine while the record was never saved."],
          ["Invented parts", "AI tools sometimes call functions or packages that do not exist, or that belong to another library."],
          ["Checks in the wrong place", "The page hides an admin button, but the server never checks who is asking. Anyone can call it directly."],
          ["Keys in the browser", "Secret keys placed in front-end code can be read by any visitor. They must be replaced, not only moved."],
        ],
      },
      {
        h: "What to try before you call anyone",
        steps: [
          ["Save a copy that you can return to", "Commit to Git or download the project before the next change. This one habit prevents most lost work."],
          ["Write down how to make the error happen", "List the page, the click, the account used and the exact message. An error you can repeat is much easier to fix."],
          ["Undo the last change", "If the project worked yesterday, compare the two versions before adding more code."],
          ["Ask for the cause, not the fix", "Tell your AI tool: explain why this happens and list the files involved, and do not change anything yet."],
          ["Stop after three failed attempts", "If the third fix has not worked, the assistant probably lacks information. More prompts often add new faults."],
        ],
      },
      {
        h: "How we repair a project",
        p: ["We work on a copy and get it running first. Then we record what works, so a repair does not quietly break it."],
        list: [
          "Reproduce the reported fault and trace it to its cause",
          "Check login, permissions and any exposed keys",
          "Fix one cause at a time, with a test for each important path",
          "Remove duplicated or unused code where it affects the fix",
          "Update packages only when it is needed and safe",
          "Explain the change in plain language, in writing",
        ],
        after: ["If you use Cursor or Claude Code yourself and want to keep doing so, see [help for Cursor and Claude Code projects](/ai-project-rescue/cursor-claude-code-help)."],
      },
      {
        h: "When repair is not the best answer",
        p: [
          "We may suggest replacing a part if it handles money or private data without proper checks, or if nobody can say what it should do. We may also find that a ready-made service does the job better than custom code.",
          "We cannot confirm that a project is repairable from a description alone. That needs a look at the code, and we will say so if the answer is no.",
        ],
      },
      {
        h: "What to prepare",
        list: ["The full project, not only the snippet with the error", "The exact error message and when it appears", "What the feature should do, in one or two sentences", "The tools and services the project uses", "The last version that worked, if you have it"],
        after: ["Please don't send passwords or API keys. If we work together, you can invite us to your repository or share a cleaned copy."],
      },
    ],
    faqs: [
      { question: "What is vibe coding, and can you fix a vibe-coded project?", answer: "Vibe coding means describing what you want and letting an AI tool write most of the code. Yes, we work on these projects. We treat them like any other codebase: run it, test it, find the weak points and agree what to change." },
      { question: "Do you use AI tools yourselves?", answer: "Our developers may use AI tools to help with the work. A developer reads and tests every change before it reaches your project." },
      { question: "Can you just review the code?", answer: "Yes. You can ask for a review only. You receive a list of findings in order of risk, and you can take it to any developer or back to your AI tool." },
      { question: "Will I be able to keep using ChatGPT on the project afterwards?", answer: "Yes. We can leave short notes on how the project is organised, so you and your AI tool are less likely to undo the repair." },
    ],
    related: ["/ai-project-rescue/app-completion", "/ai-project-rescue/cursor-claude-code-help", "/ai-project-rescue/website-deployment-help", "web-development"],
    articles: ["can-developer-fix-ai-generated-code", "common-problems-ai-generated-websites-apps", "review-ai-generated-app-before-launch"],
    closing: ["Send us the error you're tired of seeing", "Tell us what you expected and what happened. We will suggest where to look first."],
  },
  {
    slug: "cursor-claude-code-help",
    start: { project: "web-app", tool: "cursor", problem: "code-errors" },
    name: "Cursor and Claude Code Help",
    card: "Developer support for codebases built with Cursor, Claude Code, Windsurf and similar agents.",
    eyebrow: "Cursor, Claude Code and Windsurf",
    h1: "Cursor and Claude Code Help From a Developer",
    seoTitle: "Cursor and Claude Code Help: Developers for Your Project",
    seoDescription:
      "Coding agent going in circles? Developers review Cursor and Claude Code projects, untangle large changes, add tests and get your work ready to ship.",
    intro:
      "Coding agents work directly in your files, so they can move fast in the wrong direction. We help you find the last good version, understand what changed and get the project steady again.",
    cta: "Get Help With My Codebase",
    answer: [
      "Who can help with a Cursor or Claude Code project?",
      "A developer who can read the whole repository, run it and compare its history. Because these tools edit ordinary files, no special access is needed beyond the code. The useful work is reviewing large changes, adding tests and writing down rules that the agent will follow next time.",
    ],
    sections: [
      {
        h: "Problems we see with coding agents",
        cards: [
          ["One request, forty files", "The agent changed far more than you asked. Nobody can review that much at once, so errors slip through."],
          ["Two ways of doing everything", "Different sessions chose different patterns. You now have two login systems or three date formats."],
          ["Tests that prove nothing", "The agent changed a test until it passed. The test now agrees with the bug."],
          ["Lost work", "An agent ran a Git command that threw away changes you had not committed."],
        ],
      },
      {
        h: "Get back to a safe point",
        steps: [
          ["Stop the agent and look at the changes", "Run git status and git diff, or open the source control panel. Check what is different before you accept or discard anything."],
          ["Restore carefully", "Both tools keep checkpoints, but these are for undoing agent edits. [Cursor's documentation](https://cursor.com/docs/agent/overview) says to use Git for permanent version control. Claude Code's checkpoints [cover only files changed with its own editing tools](https://code.claude.com/docs/en/checkpointing)."],
          ["Commit a working version", "Make a commit when the project runs, even if it is not finished. Then ask for one change at a time."],
          ["Give the agent a check it can run", "Tell it the command for your tests or build, and ask it to show the result. [Claude Code's guide](https://code.claude.com/docs/en/best-practices) recommends giving it a way to verify its own work."],
        ],
      },
      {
        h: "What we do on these projects",
        list: [
          "Review a large agent change and separate what to keep",
          "Settle on one pattern where the code has several",
          "Add tests around login, payments and data changes",
          "Write a short rules file for Cursor or a CLAUDE.md for Claude Code",
          "Set permissions so risky commands ask you first",
          "Fix the build and prepare the project for release",
        ],
        after: ["Rules files help, but an agent can still ignore them. Checks that must always run belong in your build process, not in a prompt."],
      },
      {
        h: "You can keep building",
        p: [
          "Some clients want us to finish the project. Others want a review every few weeks while they keep working with their agent. Both are fine.",
          "If you stay hands-on, we agree which parts of the code each of us will change, so your agent and our developer do not overwrite each other.",
        ],
      },
      {
        h: "What to prepare",
        list: ["Read access to the repository, or a copy without secret keys", "The date or commit when it last worked", "Any rules file, such as .cursor/rules or CLAUDE.md", "The commands you use to run, test and build", "What you want finished first"],
        after: ["We do not need your Cursor or Claude account. We are independent of both companies, so billing and account problems must go to them."],
      },
    ],
    faqs: [
      { question: "Can you work in my repository while I keep using Cursor?", answer: "Yes. We work on a separate branch and send changes for you to review. We agree who edits which area, so changes do not collide." },
      { question: "My agent deleted code I had not committed. Can you get it back?", answer: "Sometimes. Your editor's local history, the tool's checkpoints or a stash may still hold it. Stop working in that folder first, because new edits can make recovery harder." },
      { question: "Do you also help with Windsurf and GitHub Copilot?", answer: "Yes. These tools also produce normal project files, so the review and repair work is the same." },
      { question: "Can you teach our team to use these tools safely?", answer: "We can set up rules, checks and a review routine for your project and walk your team through them. Tell us how many people are involved." },
    ],
    related: ["/ai-project-rescue/ai-generated-code-fixing", "/ai-project-rescue/app-completion", "/ai-project-rescue/website-deployment-help", "hire-dedicated-developers"],
    articles: ["can-developer-fix-ai-generated-code", "take-over-existing-software-project", "review-ai-generated-app-before-launch"],
    closing: ["Is your agent going round in circles?", "Tell us what you asked for and what it changed. We can help you find the last good point."],
  },
  {
    slug: "website-completion",
    start: { project: "website", problem: "finish-website" },
    name: "Website Completion",
    card: "Finish an AI-built website: working forms, mobile layout, content editing, domain and launch.",
    eyebrow: "For unfinished websites",
    h1: "Finish the Website You Started With AI",
    seoTitle: "Finish Your Unfinished Website With Expert Developers",
    seoDescription:
      "Started a website with ChatGPT, Wix, Framer, Webflow, Elementor or another tool? We finish pages, forms, mobile layout, domain and launch checks.",
    intro:
      "The home page looks right, but the form sends nothing, the menu breaks on a phone and the domain is not connected. We finish those last pieces and keep the parts you already like.",
    cta: "Finish My Website",
    answer: [
      "Can someone finish a website I started with AI?",
      "Yes. We check what you have, list what is missing and complete it in the same tool or in code. A typical finish covers forms, mobile layout, remaining pages, page titles, analytics, legal pages, domain and a test before launch. You keep your design unless there is a good reason to change it.",
    ],
    sections: [
      {
        h: "Where AI-built websites usually stop",
        table: {
          caption: "Common gaps in AI-built websites",
          head: ["What you see", "What is often missing"],
          rows: [
            ["The form says thank you, but no email arrives", "Nothing on the server receives the form, or the email service is not set up"],
            ["It looks good on a laptop only", "Fixed widths, large images and a menu that was never built for touch"],
            ["Links go nowhere", "Pages in the menu that the tool named but did not create"],
            ["You need the AI tool to change a phone number", "No content editor, so every small change means touching code"],
            ["The old address still shows", "Domain records, redirects or the SSL certificate are not finished"],
          ],
        },
      },
      {
        h: "Check these five things yourself",
        steps: [
          ["Send your own form", "Use a real address and check the inbox, the spam folder and any saved entries."],
          ["Open every menu link on a phone", "Use mobile data rather than your office Wi-Fi. You will notice slow pages."],
          ["Read the text aloud", "Look for sample names, false reviews, made-up numbers and services that you do not offer. AI tools add these."],
          ["Check who owns the accounts", "The domain, hosting and builder should all be in your name."],
          ["Search for one of your pages", "Type site:yourdomain.com in Google. No results may mean that the site is new or blocked."],
        ],
      },
      {
        h: "Stay in the builder or move to code?",
        p: ["Staying is usually quicker. Webflow, Wix, Framer, WordPress and Elementor can all carry a business website, and your team can keep editing it."],
        cards: [
          ["Stay when", "The site is mostly pages and forms, your team edits it often, and the builder has the features you need."],
          ["Move when", "You need customer accounts, unusual logic or deep integrations, or the monthly platform cost no longer makes sense."],
        ],
        after: ["Some builders do not let you export a working site. We check that before recommending a move. If you do move, [migration SEO](/services/website-migration-seo) protects the addresses that already bring visitors."],
      },
      {
        h: "What we can finish",
        list: ["Missing pages and sections", "Contact, quote and booking forms with email delivery", "Mobile and tablet layout", "Content editing for your team", "Page titles, sitemap and analytics", "Speed problems caused by images and scripts", "Domain, SSL and redirects", "A final check on real devices"],
      },
      {
        h: "What to prepare",
        list: ["The website or preview link", "The tool it was made with", "A list of pages you still need", "Your logo, photos and final text", "Who manages your domain"],
        after: ["Text and photos are the most common delay. If yours are not ready, tell us and we can plan the build around them."],
      },
    ],
    faqs: [
      { question: "Can you finish a website that ChatGPT wrote?", answer: "Yes. We need the full files rather than parts of the chat. We put them into one project, check that it runs, then add forms, missing pages and hosting." },
      { question: "Why does my contact form not send email?", answer: "Most often, nothing is connected behind it. The page needs a server function or form service to receive the message, and an email service that is allowed to send for your domain. A form should also show success only after the message is accepted." },
      { question: "Can I keep editing the website after you finish?", answer: "Yes. In a builder you keep the same editor. For a coded site we can add a content system, so you do not need to touch the code." },
      { question: "Can you launch it as well?", answer: "Yes. We connect the domain, set up SSL and redirects, and test the live site. See website deployment help for what that involves." },
    ],
    related: ["/ai-project-rescue/website-deployment-help", "/ai-project-rescue/ai-website-seo", "wordpress-development", "web-development"],
    articles: ["finish-website-created-with-chatgpt", "common-problems-ai-generated-websites-apps", "ai-website-builder-vs-professional-developer"],
    closing: ["Your website is closer than it feels", "Send us the link and tell us what is left. We will help you work out the shortest route to launch."],
  },
  {
    slug: "app-completion",
    start: { project: "web-app", problem: "finish-app" },
    name: "App and MVP Completion",
    card: "Take an AI-built prototype to a dependable web or mobile app that real people can use.",
    eyebrow: "For unfinished apps and MVPs",
    h1: "Turn Your AI-Built App Into One People Can Use",
    seoTitle: "App and MVP Completion for AI-Built Projects",
    seoDescription:
      "Hire developers to complete an unfinished AI-built app or MVP: backend, login, database, payments, testing and release for web, iOS and Android.",
    intro:
      "Your prototype shows the idea. Real users need accounts that stay private, payments that match orders and an app that still works when something goes wrong. We build the part between demo and launch.",
    cta: "Finish My App",
    answer: [
      "Can an AI-built prototype become a real product?",
      "Often, yes. Screens and flows can usually be kept. What most prototypes lack is work you cannot see: access rules, server checks, error handling, backups and tests. A developer reviews those areas, keeps what is sound, rebuilds what is not and then prepares the app for release.",
    ],
    sections: [
      {
        h: "The part a prototype does not show",
        table: {
          caption: "Prototype compared with an app that is ready for users",
          head: ["Area", "In many prototypes", "Before real users"],
          rows: [
            ["Login", "One test account works", "Sign-up, password reset, roles and sessions all work"],
            ["Data access", "Any signed-in user can read every row", "The database or server checks each request"],
            ["Payments", "The success page marks an order as paid", "A verified message from the payment provider does"],
            ["Errors", "The screen stays blank", "The user sees what to do, and you see a log"],
            ["Data", "Sample records", "Real structure, backups and a tested restore"],
            ["Changes", "Edited on the live app", "Tested on a separate copy first"],
          ],
        },
      },
      {
        h: "Find out how far along you are",
        steps: [
          ["Use two accounts", "Sign in as two people in two browsers. Try to open one person's record from the other account by copying the address."],
          ["Do things twice", "Double-click the pay button. Submit the same form again. Refresh halfway."],
          ["Do things wrong", "Leave fields empty, upload a large file and turn off the internet for a moment."],
          ["Write the one journey that matters", "For example: sign up, create a booking, pay, receive confirmation. That journey must work before you add anything else."],
        ],
        after: ["If one user can see another user's data, stop sharing the app until it is fixed."],
      },
      {
        h: "How we complete an app",
        steps: [
          ["Review", "We run the app, read the code and list what can stay."],
          ["Agree the first release", "You choose what must be in it. The rest goes on a later list, not in the bin."],
          ["Build the foundations", "Login, permissions, database and payments come before new screens."],
          ["Test with your scenarios", "You try each part on a private test version as it is finished."],
          ["Release and hand over", "We publish the app, and you keep the code, the accounts and the notes."],
        ],
      },
      {
        h: "Web, iOS and Android",
        p: [
          "A web app can be published as soon as it is ready. Store apps also need developer accounts in your name, privacy details, screenshots and a review by Apple or Google. Plan for that step, because a store can reject an app and ask for changes.",
          "If your prototype is a website, putting it inside an app shell may not pass review. We compare that option with [Flutter](/services/flutter-development) and [React Native](/services/react-native-development) before you spend money on it.",
        ],
        after: ["Built in Bubble or FlutterFlow? We can keep working there. FlutterFlow lets you export Flutter code on some plans, while a Bubble app stays on Bubble, so leaving it means rebuilding the app."],
      },
      {
        h: "What to prepare",
        list: ["A link or test version, and access to the code when we ask for it", "The main journey, written in five lines", "Which user types exist and what each may see", "Services it connects to, such as Stripe, Supabase or Firebase", "Anything you have promised to customers or investors, including dates"],
      },
    ],
    faqs: [
      { question: "Can I hire a developer to finish only part of my app?", answer: "Yes. You can ask for one piece, such as login or payments. We still check how it connects to the rest, because a payment feature is only as safe as the accounts and orders behind it." },
      { question: "How long does it take to finish an MVP?", answer: "It depends on what is missing and how sound the existing code is. We give a timeline with the scope after a review, because any number before that would be a guess." },
      { question: "Will I own the finished code?", answer: "Ownership is set out in the written agreement before work starts. We recommend keeping the repository, hosting, database and store accounts in your name from the first day." },
      { question: "Can you help if I am not technical?", answer: "Yes. We describe choices by what they mean for your users, your costs and your launch, and we write down each decision." },
    ],
    related: ["/ai-project-rescue/lovable-development-help", "/ai-project-rescue/ai-generated-code-fixing", "mobile-app-development", "web-development"],
    articles: ["ai-mvp-to-production-ready-product", "cost-to-complete-unfinished-application", "mvp-launch-checklist-non-technical-founders"],
    closing: ["You have the idea working. Let's finish the rest.", "Tell us what the app should do and where it stops. We will help you decide what belongs in the first release."],
  },
];
