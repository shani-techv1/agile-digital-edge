export const platformPages = [
  {
    slug: "lovable-development-help",
    start: { project: "web-app", tool: "lovable" },
    name: "Lovable Development Help",
    card: "Fix login, Supabase, permissions, custom features and deployment in a Lovable app.",
    eyebrow: "Lovable app support",
    h1: "Lovable App Stuck? Get a Developer to Help",
    seoTitle: "Lovable Development Help: Fix and Finish Your App",
    seoDescription:
      "Independent developers for Lovable apps. Get help with login, Supabase access rules, custom features, GitHub, deployment and finishing your project.",
    intro:
      "Lovable gets an app on screen quickly. The hard part often starts with login, data access and moving to your own domain or hosting. We work from your code and fix those parts with you.",
    cta: "Get Help With My Lovable App",
    answer: [
      "Can a developer finish my Lovable app?",
      "Yes. Lovable can sync your project with GitHub, so a developer can work on the code directly and the changes flow back. Most jobs involve login, Supabase access rules, payments, emails or deployment. You can keep using Lovable for screens while a developer handles the parts that need testing.",
    ],
    sections: [
      {
        h: "What usually goes wrong",
        cards: [
          ["Login works in the preview only", "Supabase sends people back only to addresses you have allowed. Your live domain may be missing from the list."],
          ["Lists are empty after login", "Row Level Security is on, but no policy lets the user read their rows. Supabase then returns nothing rather than an error."],
          ["Everyone can see everything", "The opposite problem: a table has no access rules, or a rule allows any signed-in user."],
          ["Emails do not arrive", "The email service, sender domain or server function has not been set up for real use."],
          ["Credits spent on one bug", "The chat changes a different file each time. The cause is in the database or settings, where the prompt is not looking."],
          ["A payment does not unlock the plan", "The app relies on the return page instead of a verified message from the payment provider."],
        ],
      },
      {
        h: "Check these first",
        steps: [
          ["Look at the allowed addresses", "In Supabase, open the URL settings for authentication. Add your live domain and the preview address you use."],
          ["Test with a second account", "Create two users. Each should see only their own records."],
          ["Find your keys", "The publishable key may appear in the browser. The secret or service role key must not. [Supabase explains the difference](https://supabase.com/docs/guides/getting-started/api-keys)."],
          ["Connect GitHub", "This gives you a history outside the chat. [Lovable's guide](https://docs.lovable.dev/integrations/github) says it creates a new repository and cannot connect to an existing one."],
          ["Go back to a working version", "Use version history before asking for a fifth fix."],
        ],
        after: ["Turning Row Level Security off may make the data appear. It can also show your customers' data to anyone, so please don't leave it off."],
      },
      {
        h: "Hosting a Lovable app elsewhere",
        p: [
          "You can publish from Lovable, or deploy the GitHub code to another host. The right host depends on how old the project is. According to [Lovable's documentation](https://docs.lovable.dev/tips-tricks/external-deployment-hosting), older React and Vite apps can run on static hosting, while newer TanStack Start apps need a host that runs a server.",
          "Moving the front end does not move the database, login users or files. If you want those in your own Supabase account too, that is a separate step with its own testing.",
        ],
      },
      {
        h: "How we work with your project",
        list: [
          "Work in a branch of your GitHub repository",
          "Review tables, policies and server functions first",
          "Fix login and redirects on both preview and live addresses",
          "Add custom features and integrations in code",
          "Test payments and emails with test accounts",
          "Agree when you use Lovable and when we edit, so changes do not clash",
        ],
        after: ["We are independent developers and have no partnership with Lovable. For account, billing or outage questions, contact Lovable support."],
      },
      {
        h: "What to prepare",
        list: ["The published or preview link", "What each type of user should be able to see", "Whether you use Lovable's built-in backend or your own Supabase project", "The feature that stops you from launching", "The last few things you asked Lovable to change"],
      },
    ],
    faqs: [
      { question: "Do I have to leave Lovable to work with you?", answer: "No. With GitHub connected, you can keep using Lovable while we work on the code. We agree on timing so both sides are not editing the same files." },
      { question: "Can you connect my Lovable app to my own Supabase project?", answer: "In many cases, yes. We check how the current backend is set up, then plan tables, users, files, keys and functions. Moving live users needs more care than moving an empty project." },
      { question: "Why does my Lovable login work in preview but not on my domain?", answer: "The usual cause is the list of allowed redirect addresses. The live domain must be added in the authentication settings, and in the Google or other provider account if you use social login." },
      { question: "Can you turn my Lovable app into a mobile app?", answer: "Possibly. A responsive web app may be enough. For the App Store or Google Play, we compare wrapping the web app with building a native version that uses the same backend." },
    ],
    related: ["/ai-project-rescue/app-completion", "/ai-project-rescue/website-deployment-help", "/ai-project-rescue/bolt-development-help", "react-development"],
    articles: ["lovable-app-stuck-what-to-check", "ai-app-works-locally-fails-after-deployment", "ai-mvp-to-production-ready-product"],
    closing: ["Get your Lovable app over the line", "Tell us which screen or step fails. You don't need to know why."],
  },
  {
    slug: "replit-development-help",
    start: { project: "web-app", tool: "replit" },
    name: "Replit Development Help",
    card: "Fix published Replit apps: secrets, databases, lost files, failed builds and unfinished features.",
    eyebrow: "Replit app support",
    h1: "Replit App Help When Publishing Goes Wrong",
    seoTitle: "Replit Development Help: Fix and Publish Your App",
    seoDescription:
      "Hire developers for a Replit app that fails after publishing. We fix secrets, databases, lost uploads, ports and unfinished features, then test it live.",
    intro:
      "The app runs in the Replit editor, then the published version fails, shows no data or loses uploaded files. The two run in different environments. We find the difference and fix it.",
    cta: "Get Help With My Replit App",
    answer: [
      "Why does my Replit app work in the editor but not when published?",
      "The published app is a separate environment. It has its own secrets and database, and files saved to its disk are reset each time you publish. A missing secret, an empty production database or the wrong publishing type causes most failures. The logs of the published app normally show which one.",
    ],
    sections: [
      {
        h: "Match the symptom to the cause",
        table: {
          caption: "Replit publishing problems and likely causes",
          head: ["What happens", "Where to look"],
          rows: [
            ["The app starts, then crashes", "A secret exists in the workspace but not in the published app. Publish again after adding it"],
            ["The pages load, but there is no data", "Development and production databases are separate. Publishing carries over the structure, not your test records"],
            ["Uploads vanish after an update", "Files were saved on the app's own disk, which is reset on each publish. They need proper file storage"],
            ["Forms and login do nothing", "The app was published as a static site, which cannot run server code"],
            ["The health check fails", "The server listens on the wrong address or port, or takes too long to start"],
          ],
        },
        after: ["Replit covers these points in its [publishing help](https://docs.replit.com/help/deployment-and-publishing) and [troubleshooting guide](https://docs.replit.com/build/troubleshooting)."],
      },
      {
        h: "A safe order for checking",
        steps: [
          ["Read the published app's logs", "Look for the first error, not the last. Later messages are often results of the first."],
          ["Compare secrets by name", "Check that each name used in the code exists for the published app. Never paste the values into a chat."],
          ["Check which database you are looking at", "Before you edit or delete anything, confirm whether it is development or production."],
          ["Try a small publish", "Publish one change and test it. Ten changes at once hide the cause."],
        ],
      },
      {
        h: "Working with Replit Agent",
        p: ["Agent can change several parts of an app in one go, including database structure. That is useful early on and risky once customers use the app. Ask it to describe a change before it makes one, and keep a checkpoint or Git commit that you know works."],
        list: ["Review database changes before they reach live data", "Keep a backup that does not depend on the app itself", "Give each important feature one test you can repeat", "Move large uploads to object storage early"],
      },
      {
        h: "Stay on Replit or move?",
        p: [
          "Staying makes sense when the app fits the platform, the running cost suits you and you enjoy working there. We can fix it in place.",
          "Moving can help when you need a specific region, tighter control or a workflow for several developers. The code can usually move. Replit's own login, database, storage and Agent integrations need replacements, so we list those before estimating a move.",
        ],
      },
      {
        h: "What to prepare",
        list: ["The published link and what fails on it", "The first error in the logs, with any keys removed", "How the app was published: static, autoscale or another type", "Whether real customers are using it now", "Services it connects to"],
        after: ["If we need to see the project, you can invite us instead of sharing your password. We are independent of Replit."],
      },
    ],
    faqs: [
      { question: "Can I hire a developer to work inside my Replit project?", answer: "Yes. You can invite us to the project or connect it to GitHub. We agree which method suits you and what access is needed. Please don't send your Replit password." },
      { question: "Why did my uploaded images disappear?", answer: "The published app's disk is reset each time you publish, so files saved there are not kept. The fix is to store uploads in object storage and save only their address in the database." },
      { question: "Can you move my Replit app to other hosting?", answer: "Often, yes. We check which Replit services the app relies on, replace those that cannot move, copy the data and test the new version before the domain changes." },
      { question: "Is my live database safe if I keep asking Agent for changes?", answer: "Replit separates development and production data, which helps. A change to the database structure can still affect live data when you publish. Review those changes and take a backup first." },
    ],
    related: ["/ai-project-rescue/website-deployment-help", "/ai-project-rescue/app-completion", "/ai-project-rescue/ai-generated-code-fixing", "/ai-project-rescue/lovable-development-help"],
    articles: ["ai-app-works-locally-fails-after-deployment", "review-ai-generated-app-before-launch", "cost-to-complete-unfinished-application"],
    closing: ["Works in the editor? That's a good start.", "Tell us what the published version does differently and we will help you trace it."],
  },
  {
    slug: "bolt-development-help",
    start: { project: "web-app", tool: "bolt" },
    name: "Bolt.new Development Help",
    card: "Get a Bolt.new project out of the browser and onto dependable hosting, with a real backend.",
    eyebrow: "Bolt.new project support",
    h1: "Bolt.new Help for Projects That Won't Publish",
    seoTitle: "Bolt.new Development Help: Fix, Finish and Publish",
    seoDescription:
      "Bolt.new project failing to publish, losing its database or using too many tokens? Our developers export, repair and finish it, then test the live version.",
    intro:
      "Bolt runs your project inside the browser, which is great for trying ideas. Publishing it, connecting live data and keeping it running are separate jobs. We help with those.",
    cta: "Get Help With My Bolt Project",
    answer: [
      "Can a developer take over a Bolt.new project?",
      "Yes. You can download a Bolt project and run it as a normal codebase, so a developer can test it outside the browser. That quickly shows whether the fault is in your code, the settings or the hosting. The project can then go back to Bolt or be published somewhere else.",
    ],
    sections: [
      {
        h: "Problems that bring people to us",
        cards: [
          ["Too large to deploy", "Big images and videos inside the project can stop it from publishing. They belong in media storage."],
          ["The site went offline", "Bolt's help pages say a site can go offline for the rest of the month after passing its hosting limits. Check your usage before looking for a bug."],
          ["The database stopped answering", "Some connected databases pause when unused. The app then looks broken although its code has not changed."],
          ["Tokens vanish on small changes", "Long projects need more context for every request. A small manual edit is cheaper than another full prompt."],
          ["It works in Bolt, not after download", "Bolt runs code in a browser environment. A normal server has different settings, file access and Node version."],
          ["Buttons without a backend", "The interface is complete, but nothing saves, sends or checks the data."],
        ],
      },
      {
        h: "Try the project outside Bolt",
        steps: [
          ["Download it", "Export the project as a ZIP file and keep that copy untouched."],
          ["Run it", "Bolt's guide suggests npm install, then npm run dev. If this fails, the message tells you what the browser was hiding."],
          ["Build it", "Run npm run build as well. Hosting uses the build, and stricter checks appear here."],
          ["Compare settings", "List each environment variable the code expects and check that your host has it."],
        ],
        after: ["Bolt's own [publishing help](https://support.bolt.new/troubleshooting/publish-issues) covers platform errors. If the ZIP builds without errors, look at hosting. If it does not, look at the code."],
      },
      {
        h: "Which hosting fits?",
        p: ["Bolt can publish to its own hosting or to Netlify. Its built-in hosting is simple. Your own hosting account gives you more control over limits, logs and backups."],
        table: {
          caption: "Hosting choices for a Bolt project",
          head: ["Choice", "Works well for", "Think about"],
          rows: [
            ["Bolt hosting", "Demos, small sites and early versions", "Monthly limits and what happens when you reach them"],
            ["Netlify", "Websites and front ends with light server functions", "Where the database lives and who owns that account"],
            ["Another host", "Apps with steady traffic, background jobs or special needs", "Setup and upkeep need someone responsible"],
          ],
        },
      },
      {
        h: "What we can finish",
        list: ["Failed builds and publishing errors", "Login, database and file storage", "Real email, payment and API connections", "Large files and slow first loads", "Move to a repository with proper history", "Custom domain and live testing"],
      },
      {
        h: "What to prepare",
        list: ["Your Bolt project link or exported ZIP, without secret keys", "The message shown when publishing fails", "Which database and hosting are connected", "What should happen when each main button is used"],
        after: ["We are an independent development company with no partnership with Bolt. Token, plan and account questions go to Bolt support."],
      },
    ],
    faqs: [
      { question: "Can I leave Bolt and keep my project?", answer: "Yes. The code can be downloaded and run elsewhere. The database, login users, files and settings need their own plan, because they are not all inside the ZIP file." },
      { question: "Why does my Bolt project fail only when I publish?", answer: "Publishing creates a final build, which is stricter than the preview. Type errors, missing environment variables, letter case in file names and large files are common reasons." },
      { question: "Can you help me use fewer tokens?", answer: "We can fix the hard parts by hand and organise the project so later prompts stay small. We cannot change Bolt's pricing or token rules." },
      { question: "Can you add a backend to a Bolt frontend?", answer: "Yes. We define what must be saved, who may see it and what happens on errors. Then we connect a database and server functions to the screens you already have." },
    ],
    related: ["/ai-project-rescue/website-deployment-help", "/ai-project-rescue/app-completion", "/ai-project-rescue/replit-development-help", "nextjs-development"],
    articles: ["ai-app-works-locally-fails-after-deployment", "built-app-with-ai-what-next", "ai-mvp-to-production-ready-product"],
    closing: ["Take your Bolt project further", "Tell us the message you see, or simply where it stops. We will suggest a next step."],
  },
  {
    slug: "website-deployment-help",
    start: { project: "hosting", problem: "deployment" },
    name: "Website and App Deployment Help",
    card: "Fix failed builds, missing settings, domains, SSL and email so your project works online.",
    eyebrow: "Hosting, domains and launch",
    h1: "Get Your AI-Built Website or App Online",
    seoTitle: "Deploy an AI-Generated Website or App: Expert Help",
    seoDescription:
      "Your AI-built project works on your computer but not online? We fix builds, environment variables, databases, domains, SSL and email, then test the live site.",
    intro:
      "It runs on your computer. Online you get a blank page, a build error or a domain that points nowhere. We go through the path from your code to the live address and fix each break.",
    cta: "Help Me Go Live",
    answer: [
      "Why does my project work locally but fail online?",
      "Your computer has things the host does not: saved settings, a local database, installed software and files that were never uploaded. Hosting also builds the project from scratch and uses stricter rules. Read the build log first. If the build passes, check the settings and database, then the domain.",
    ],
    sections: [
      {
        h: "Find where it breaks",
        table: {
          caption: "Deployment symptoms by stage",
          head: ["Stage", "What you see", "Common causes"],
          rows: [
            ["Build", "The host reports a failed build", "Type errors, a missing package, wrong Node version, file names that differ only by capital letters"],
            ["Start", "Error 500 or 502", "Missing environment variable, wrong start command or port"],
            ["Data", "Pages open but show nothing", "The app still points to a local database, or the live one blocks the connection"],
            ["Login", "People are sent back to localhost", "The live address is not in the login provider's allowed list"],
            ["Domain", "The old site or a warning appears", "DNS records, a waiting SSL certificate or a saved old version"],
            ["Email", "Messages go missing", "The host blocks mail ports, or the domain lacks SPF and DKIM records"],
          ],
        },
      },
      {
        h: "Before you change hosting",
        steps: [
          ["Run the final build on your computer", "The command is often npm run build. If it fails there, changing host will not help."],
          ["List the settings", "Write the names of all environment variables. Add the live values in the host's settings, never in the code."],
          ["Redeploy after changing a setting", "Many hosts read settings only when the project is built or started."],
          ["Test the host's own address first", "If that works and your domain does not, the fault is in DNS or SSL."],
          ["Note the DNS records before editing", "Deleting the wrong record can stop your email. Take a screenshot first."],
        ],
      },
      {
        h: "Choosing where to host",
        cards: [
          ["Static hosting", "Suits sites made only of finished pages. It is simple and cheap, but it cannot run server code by itself."],
          ["Server or serverless hosting", "Needed for login, payments, form handling or pages built on request."],
          ["Platform hosting", "The builder runs it for you. It is easy to start with, but check limits, export options and who owns the domain."],
        ],
        after: ["We recommend hosting after we know what the project runs and how many people will use it. The accounts should be yours."],
      },
      {
        h: "What we do",
        list: ["Read the logs and fix the build", "Set up separate test and live versions", "Move the database and files where needed", "Connect the domain with SSL and redirects", "Set up form and account emails with the right DNS records", "Test login, payments and forms on the live address", "Record how to publish the next change and how to go back"],
        after: ["Replacing a website that already ranks on Google? Plan the redirects first. See [website migration SEO](/services/website-migration-seo)."],
      },
      {
        h: "What to prepare",
        list: ["The link that fails, if there is one", "The first error in the build log", "The host you use or want to use", "Where your domain was bought", "Whether email runs on the same domain"],
        after: ["We never need your hosting password in a form or email. Most hosts let you invite a team member and remove them later."],
      },
    ],
    faqs: [
      { question: "Can you publish a website ChatGPT made for me?", answer: "Yes. We put the files into a project, check that they work together, choose suitable hosting and connect your domain. If the site has forms, we also set up a way to receive the messages." },
      { question: "Will my email stop working when I connect the domain?", answer: "It should not, as long as the mail records stay in place. Problems happen when name servers are changed and the old MX, SPF or DKIM records are not copied. We record them before making changes." },
      { question: "How long does a domain change take?", answer: "Many changes show within minutes or hours, but some networks keep old records for longer. The time depends on the record's settings, so we lower that value before a planned launch when we can." },
      { question: "Can you deploy a project to an account I own?", answer: "Yes, and we recommend it. You create the account, invite us with the access needed and remove that access when the work is done." },
    ],
    related: ["/ai-project-rescue/replit-development-help", "/ai-project-rescue/website-completion", "website-maintenance", "website-migration-seo"],
    articles: ["ai-app-works-locally-fails-after-deployment", "finish-website-created-with-chatgpt", "mvp-launch-checklist-non-technical-founders"],
    closing: ["Let's get it live", "Send us the error or describe what you see. A screenshot of the build log is a good start."],
  },
];
