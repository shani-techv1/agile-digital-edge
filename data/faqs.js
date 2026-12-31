// Shared by the visible FAQ sections and their FAQPage structured data.
const ecommercePlatforms = {
  question: "Which ecommerce platforms do you work with?",
  answer:
    "We work with Shopify, Shopify Plus, BigCommerce, and WooCommerce, and we build headless storefronts with React and Next.js when a theme is not enough. If you are unsure which platform fits, a free ecommerce audit is a good place to start.",
};

const migration = {
  question: "Can you migrate my store without losing SEO?",
  answer:
    "We plan every migration to protect existing search visibility: we map old URLs to new ones, set up 301 redirects, carry over titles, descriptions, and structured data, and check indexing after launch. Some movement in rankings is normal after a migration, and no agency can guarantee positions, but careful preparation reduces the risk.",
};

const whiteLabel = {
  question: "Do you offer white-label development?",
  answer:
    "Yes. We build websites, ecommerce stores, Shopify apps, and custom software that agencies deliver under their own brand. You keep the client relationship, and confidentiality terms are agreed before work starts.",
};

const shopifyCost = {
  question: "How much does a Shopify store cost?",
  answer:
    "It depends on the design, the number of products, integrations, custom features, and whether you are migrating from another platform. We quote a store once the scope is clear. Shopify's own subscription, paid apps, and payment fees are charged separately by those providers.",
};

export const homeFaqs = [
  {
    question: "What does Agile Digital Edge do?",
    answer:
      "Agile Digital Edge is a software development and digital marketing company. We build websites, online stores, mobile apps and AI-powered tools, migrate websites between platforms, and provide SEO, paid advertising and social media services. We work directly with businesses and behind the scenes for digital agencies.",
  },
  {
    question: "Does Agile Digital Edge work with international agencies?",
    answer:
      "Yes. We work remotely with agencies and businesses in the United States, Australia, the United Kingdom and Canada. Agencies can send single projects, add dedicated developers, or use us as a white-label team. Shared working hours are agreed before the work starts.",
  },
  {
    question: "How does white-label development work?",
    answer:
      "Your agency manages the client, the price and the final approval. We estimate, build and test the work, then hand it over under your brand. We can sign an NDA before you share details, and we do not contact your clients unless you ask us to.",
  },
  {
    question: "How much does a custom web application cost?",
    answer:
      "Cost depends on the number of screens, user roles, integrations, data migration, security needs and how much is unknown at the start. We define a first version with you and quote for that scope, with milestones and exclusions. Smaller websites have set prices on our web packages page.",
  },
  {
    question: "Can you take over a website or application built by someone else?",
    answer:
      "Yes. We start with a review of the code, hosting, access and licenses, and tell you what is safe to keep and what needs attention. After that we can maintain it, add features or plan a move to another platform.",
  },
];

export const servicesFaqs = [
  ecommercePlatforms,
  migration,
  whiteLabel,
  shopifyCost,
  {
    question: "Can I hire your team for a single project?",
    answer:
      "Yes. You can work with us on a defined project with an agreed scope and milestones, or bring in dedicated developers for an ongoing roadmap.",
  },
];

export const whiteLabelFaqs = [
  {
    question: "What is white label software development?",
    answer:
      "White label software development is a partnership in which Agile Digital Edge builds the software and your agency delivers it under its own brand. You own the client relationship, and we work behind the scenes as your engineering team.",
  },
  {
    question: "Why do agencies use a white label development partner?",
    answer:
      "It lets an agency take on more work, or more technical work, without recruiting for every role. You can add developers for a busy period or a specialist project, and scale back when it ends.",
  },
  {
    question: "Can your developers work directly with our internal team?",
    answer:
      "Yes. Our developers can join your communication channels, version control, and project tracking tools. Working-hour overlap and response expectations are agreed at the start of the engagement.",
  },
  {
    question: "How do you protect client confidentiality?",
    answer:
      "We can sign a Non-Disclosure Agreement before you share project details. We do not contact your clients directly unless you ask us to, and we do not publish white-label work without your written permission.",
  },
  { ...whiteLabel, question: "Do you offer white-label development for ecommerce stores?" },
  ecommercePlatforms,
  migration,
  shopifyCost,
];

export const webPackageFaqs = [
  {
    question: "What is included in Agile Digital Edge web packages?",
    answer: "Every package includes website design and development, page content, keyword research, SEO-friendly markup, hosting, an SSL certificate, domain-based email accounts, and an admin panel. Logo design, AI chat, and daily backups start with Web Advanced. Payment gateways and custom lead forms start with Web Professional."
  },
  {
    question: "How do I choose the right web package?",
    answer: "Your choice should align with your business scale and digital strategy. Web Essential suits small businesses that need a professional website. Web Advanced adds logo design, AI chat, and daily backups. Choose Web Professional or Web Enterprise if you need payment gateways, an explainer video, or a larger custom website."
  },
  {
    question: "Can I upgrade my web package later?",
    answer: "Yes, our websites are designed to be scalable. You can easily upgrade to a higher tier as your traffic and feature requirements increase. We plan the change with you to keep disruption to a minimum."
  },
  {
    question: "Do you provide ecommerce website development?",
    answer: "Yes. We build stores on Shopify, BigCommerce, and WooCommerce, as well as headless storefronts with React and Next.js. We can also connect payment gateways and inventory systems."
  },
  {
    question: "Will my website be mobile-friendly?",
    answer: "Yes. Every website we build is responsive and is designed to work on phones, tablets, laptops, and large monitors."
  },
  {
    question: "Is SEO included in the web packages?",
    answer: "Every package includes SEO-friendly markup, keyword research, and Google Analytics and Search Console setup. Ongoing SEO, such as content and off-page work, is available through our SEO packages. We do not guarantee search rankings."
  },
  {
    question: "Is SEO keyword research part of the packages?",
    answer: "Yes, starting from the Essential package, we conduct custom keyword research. It helps us plan headings and page content around what your customers search for."
  },
  {
    question: "Are UI/UX design services provided by you?",
    answer: "Yes. Our team can handle user research, wireframes, layouts, and prototypes before development starts, so you can review the design early."
  },
  {
    question: "Will I get to control my website immediately after launching?",
    answer: "Yes. You receive access to an admin panel where you can edit text, upload media, and publish blog posts without technical knowledge."
  },
  {
    question: "Is website maintenance part of your services?",
    answer: "Yes. Every web package includes annual maintenance hours, from 50 to 200 per year depending on the package. You can use them for code changes, design adjustments, and updates."
  }
];

export const seoPackageFaqs = [
  {
    question: "Do you provide monthly SEO packages?",
    answer: "Yes. All four SEO packages are available with monthly billing."
  },
  {
    question: "Do you offer SEO packages for small businesses?",
    answer: "Yes. Our SEO Essential package is designed for small businesses and local services that are starting to build search visibility."
  },
  {
    question: "What are your SEO reporting capabilities?",
    answer: "Every package includes a monthly SEO and keyword ranking report. Reporting becomes more frequent on higher packages, with weekly reports on Professional and daily reports on Enterprise."
  },
  {
    question: "Can you handle local SEO?",
    answer: "Yes. Google Business Profile optimization is included from the Advanced package upward, along with business listings and location-focused keywords."
  },
  {
    question: "Do you offer one-time SEO services?",
    answer: "We can carry out a one-time audit. Because search results and competitors change continuously, most websites benefit more from ongoing work."
  },
  {
    question: "How long does it take to see SEO results?",
    answer: "SEO usually takes several months, and often longer for competitive keywords. Timing depends on your website, market, and competition, so we cannot guarantee a date or a ranking position."
  },
  {
    question: "Do you provide content creation for SEO?",
    answer: "Yes, our team creates keyword-focused copy, article drafts, and landing pages written to answer what people are searching for."
  },
  {
    question: "Can you optimize e-commerce websites?",
    answer: "Yes. Ecommerce SEO can cover product structured data, category pages, site navigation, indexing, and page speed."
  },
  {
    question: "Do you offer link-building services?",
    answer: "Yes. Every package includes off-page work such as guest posts, articles, business listings, and profile creation. The Off-Page SEO tab lists each activity by package."
  },
  {
    question: "How do you decide which backlinks to build?",
    answer: "We look at how relevant the website is to your industry and audience, whether it has real content and visitors, and whether the link is useful in context. The monthly figure in each package is an upper limit across all off-page activities, not a count of editorial links. We do not promise a specific authority score or ranking."
  },
  {
    question: "Do you guarantee first-page rankings?",
    answer: "No. Rankings depend on competition, your website, and changes made by search engines, so no agency can guarantee them. We agree on the work each month and report on the results openly."
  }
];

export const ppcPackageFaqs = [
  {
    question: "What is included in Agile Digital Edge PPC packages?",
    answer: "Every package includes campaign setup, keyword targeting, ad creation, conversion tracking, negative keywords, call and sitelink extensions, and monthly reporting. Remarketing and monthly calls start with PPC Advanced."
  },
  {
    question: "How do I choose the right PPC package?",
    answer: "Choose depending on your monthly ad spend budget. PPC Essential is ideal for local services spending $500-$2999/mo on search keywords. PPC Advanced supports ad budgets up to $4999/mo with remarketing. Professional and Enterprise scale budgets up to $10,000/mo and manage campaigns across Google, Yahoo, Facebook, and LinkedIn."
  },
  {
    question: "Can I upgrade my PPC package later?",
    answer: "Yes, as your ad budget grows, you can move to a package with more ad groups, keywords, and networks. Our team handles the changes to your campaigns."
  },
  {
    question: "Do you offer a free trial?",
    answer: "Yes, we provide a 10-day complimentary trial across all packages. It covers the initial campaign structure and keyword planning, so you can see how we work before committing."
  },
  {
    question: "Which platforms are supported in each package?",
    answer: "Essential and Advanced support Google Ads. Professional adds Yahoo and LinkedIn. Enterprise covers Google, Yahoo, Facebook, and LinkedIn."
  },
  {
    question: "How is campaign success measured?",
    answer: "We track conversion rates, click-through rates (CTR), cost-per-acquisition (CPA), and overall return on ad spend (ROAS). Conversions are tracked in GA4 and summarized in your monthly report."
  },
  {
    question: "Are display and image ads included?",
    answer: "Yes, the PPC Enterprise package includes up to 2 custom graphic display/image banner designs per month deployed across display network targets."
  },
  {
    question: "Can Agile Digital Edge manage campaigns for small businesses?",
    answer: "Yes. PPC Essential is designed for smaller budgets and uses local targeting and negative keywords to reduce wasted spend."
  },
  {
    question: "Do you provide monthly reports?",
    answer: "Yes, all plans include monthly reporting. We send detailed updates analyzing click rates, conversion costs, and recommendations for ad budget changes."
  },
  {
    question: "How quickly can I start generating leads?",
    answer: "Setup and approvals typically take 3 to 5 business days. Ads can start receiving clicks soon after they go live, but the number and timing of leads depend on your offer, budget, landing page, and market."
  }
];

export const smoPackageFaqs = [
  {
    question: "What is included in Agile Digital Edge SMO packages?",
    answer: "Every package includes organic promotion, content creation, analytics tracking, account management, and monthly reporting. Paid promotion starts with SMO Advanced, and remarketing is included in SMO Enterprise."
  },
  {
    question: "How do I choose the right SMO package?",
    answer: "Choosing the right package depends on your business goals and channels. SMO Essential is perfect for organic growth and baseline postings. SMO Advanced adds paid promotion management, while SMO Enterprise introduces comprehensive remarketing campaigns and audience list setup."
  },
  {
    question: "Can Agile Digital Edge manage all social media platforms?",
    answer: "We work with Facebook, Instagram, LinkedIn, X, Pinterest, and YouTube. We recommend the channels where your audience is most active, and confirm which ones your plan covers."
  },
  {
    question: "How much do SMO packages cost?",
    answer: "Our SMO packages cost $150, $250 and $350 per month. Advertising spend is separate and is paid to the social networks. Photo shoots, video production and creator fees are also outside the monthly price."
  },
  {
    question: "How many social media channels are included?",
    answer: "Hours are listed per channel, and the number of channels is agreed with you in writing before the plan starts. Most small businesses do better with one or two well-kept channels than with five."
  },
  {
    question: "Is paid promotion included in all SMO packages?",
    answer: "Paid promotion setup, strategy, and daily ad optimization are included in our SMO Advanced and SMO Enterprise packages. It is not included in the Essential package."
  },
  {
    question: "Will campaign performance be tracked by you?",
    answer: "Yes, we monitor all social media metrics including profile visits, click-through rates, impressions, follower growth, and conversions using tracking tags and analytics tools."
  },
  {
    question: "Will you be making content for social media posts?",
    answer: "Yes. Our content team creates custom visual graphics, captions, and hashtag clusters tailored to your brand voice for monthly publishing."
  },
  {
    question: "Do you provide hashtag strategy services?",
    answer: "Yes, hashtag research, category grouping, and custom campaign hashtag optimization are included in all of our organic promotion strategies."
  },
  {
    question: "Are remarketing campaigns part of the package?",
    answer: "Yes, social retargeting and audience remarketing list setups are included as part of the SMO Enterprise package."
  },
  {
    question: "How often will posts be published?",
    answer: "Post publishing frequency depends on the package: Essential includes 5 posts/mo, Advanced includes 8 posts/mo, and Enterprise includes 12 posts/mo."
  },
  {
    question: "Can I get support if I have questions?",
    answer: "Yes. Every plan includes email, phone, and chat support."
  }
];
