// Timing guidance for development pages. Inserted before the cost or closing sections.
const table = (caption, rows) => ({ caption, head: ["Type of work", "What sets the pace", "What you can do to help"], rows });

export const timelines = {
  "web-development": {
    h: "How long a web project takes",
    p: ["Ranges depend on scope, so treat these as planning guidance. Your proposal will show dates against milestones."],
    table: table("Web development timelines", [
      ["Landing page or small site, usually weeks", "Content and design approval", "Send final text and images early"],
      ["Business website, often one to three months", "Number of unique templates and integrations", "Agree one decision maker"],
      ["Portal or application, usually several months", "Roles, data, testing and unknowns", "Release a smaller first version"],
    ]),
  },
  "nextjs-development": {
    h: "How long a Next.js project takes",
    p: [
      "A focused marketing site with approved designs can take a few weeks. A headless CMS build takes longer, because editors need preview, content types and training as well as the front end. Applications depend mostly on data and permissions.",
      "The first milestone we aim for is a real page, with real content, running on the final hosting. It exposes problems with caching, images and environment settings while there is still time to change direction. Upgrades are scheduled differently: we move the framework first, keep features frozen, and compare key pages before and after.",
    ],
  },
  "react-development": {
    h: "How long a React application takes",
    p: [
      "A single dashboard connected to a finished API may take weeks. A product with accounts, roles, billing and reports takes months. The gap comes less from the number of screens than from the rules behind them, such as who can see, change and approve each record.",
      "We release in slices that a user could try from start to finish. For example, the first slice might let one type of user sign in, find a record and update it. That gives you something to test with staff early, and shows if the estimate for the remaining work is realistic.",
    ],
  },
  "wordpress-development": {
    h: "How long WordPress work takes",
    table: table("WordPress development timelines", [
      ["Repair or small feature, often days", "Access, backups and plugin conflicts", "Describe when the problem started"],
      ["Theme-based site, usually weeks", "Content preparation and revisions", "Choose the layout before writing copy"],
      ["Custom block theme, often one to three months", "Number of blocks and content types", "List what editors must control"],
      ["Migration from another CMS", "Content structure and URL changes", "Check export options early"],
    ]),
    after: ["We give dates after seeing the site or design. If you have a fixed launch, tell us first, and we will suggest what can wait for a second release."],
  },
  "ecommerce-development": {
    h: "Planning the launch date",
    p: [
      "Work backwards from your busiest season. A new store or platform should be stable for several weeks before a major sale, because the first real orders always reveal something: a delivery rule nobody mentioned, a missing email or a product that needs different tax treatment.",
      "Product data is the usual cause of delay. Start cleaning names, images, options and weights while design is still under way. If the date is at risk, launch with fewer categories or integrations, and keep testing time as it is.",
    ],
  },
  "shopify-development": {
    h: "How long Shopify work takes",
    table: table("Shopify project timelines", [
      ["Section or feature, often days to two weeks", "Theme quality and testing", "Share examples and edge cases"],
      ["Store on an adapted theme, usually weeks", "Product data and store policies", "Prepare images and delivery rules"],
      ["Custom theme, often one to three months", "Unique templates and approvals", "Approve mobile designs first"],
      ["Migration to Shopify", "Data quality, apps and redirects", "Decide which order history matters"],
    ]),
  },
  "shopify-app": {
    h: "Questions to answer before development",
    p: ["Clear answers here save more money than any choice of technology:"],
    list: [
      "Which event starts the process, and how often does it happen?",
      "Which system has the correct data if two disagree?",
      "What should staff see when something fails?",
      "Does the feature have to appear in the theme, checkout or admin?",
      "How many stores and orders must it handle this year?",
      "Who will pay for hosting and future API updates?",
      "What should happen to stored data if the app is removed?",
      "Which part would still be useful if you could only build one?",
    ],
    after: ["If you cannot answer all of them yet, that is fine. A short scoping session can settle the open points before any code is written."],
  },
  "woocommerce-development": {
    h: "How long WooCommerce work takes",
    p: [
      "Fixes and small features can take days once we have access and a staging copy. A store built on a suitable theme usually takes weeks. Custom product rules, subscriptions, trade pricing or a move from another platform can extend the work to a few months.",
      "Allow separate time for order testing. We run each payment method, delivery zone, discount and refund, and check the emails and stock changes that follow. Stores with unusual tax or delivery rules need more of this, not less. If your accountant or warehouse uses the order data, include them before launch.",
    ],
  },
  "bigcommerce-development": {
    h: "How long BigCommerce work takes",
    p: [
      "Theme changes and small widgets can take days or weeks. A new store with a custom Stencil theme often takes a few months, and ERP or trade pricing work can become the longest part of the plan. A headless storefront should be treated as a software project with its own maintenance.",
      "We suggest agreeing three dates and not one: when product data is final, when integrations can be tested with real accounts, and when the store opens. If the first date moves, the others usually move with it. Knowing that early gives sales and warehouse teams time to adjust.",
    ],
  },
  "mobile-app-development": {
    h: "Preparing for the first conversation",
    p: ["You do not need a specification. These notes are enough for a useful first discussion:"],
    list: [
      "Who will use the app, and how often",
      "What they do today without it",
      "The one task the first version must do well",
      "Systems it has to connect to",
      "Device features such as camera, location or Bluetooth",
      "How the app will earn or save money",
      "Any fixed date, event or funding milestone",
      "Who will answer users and manage content after launch",
    ],
  },
  "flutter-development": {
    h: "How long a Flutter app takes",
    p: [
      "A small app with accounts, a few screens and a simple backend usually takes months from design to store release. Offline use, payments, complex animation or hardware add to that. Store review is outside our control, so we never plan a public announcement for the same day as submission.",
      "We use closed test builds throughout. A handful of real users on different phones will find problems that a design review misses: a button hidden by the keyboard, text that breaks at a larger size, or a step that makes no sense with one hand. Planning two rounds of this feedback is better than one long test at the end.",
    ],
  },
  "react-native-development": {
    h: "How long a React Native app takes",
    p: [
      "Adding a mobile version of an existing product can move faster when the API is stable and business rules are already shared. A completely new product takes months, because design, backend and store preparation are still needed. Upgrades range from days to several weeks, depending on how many libraries have been abandoned.",
      "Before estimating an existing app, we build it from a clean copy of the repository. If that does not work, fixing the build becomes the first task. It sounds minor, yet it tells us a great deal about missing keys, undocumented steps and hidden dependencies.",
    ],
  },
};
