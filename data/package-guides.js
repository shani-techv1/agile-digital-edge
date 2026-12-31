// Extra guidance shown below the comparison table on each package page.
// Prices and deliverables here must match the tables in components/packages.
export const packageGuides = {
  smo: [
    {
      h: "What Are SMO Packages?",
      p: [
        "SMO packages are monthly plans for social media optimization: improving your profiles, creating and publishing posts, taking part in relevant communities and reporting the results. Our plans cost $150, $250 or $350 per month. The difference is the number of posts, the hours spent on each channel, and whether paid promotion and remarketing are managed for you. Ad spend is always separate.",
      ],
      table: {
        caption: "SMO package summary",
        head: ["", "Essential, $150/month", "Advanced, $250/month", "Enterprise, $350/month"],
        rows: [
          ["Best for", "A new or neglected profile", "A brand ready to advertise", "A site with traffic to bring back"],
          ["Posts and creatives", "5 per month", "8 per month", "12 per month"],
          ["Hours per channel", "15 per month", "40 per month", "60 per month"],
          ["Paid promotion management", "Not included", "Included", "Included"],
          ["Remarketing", "Not included", "Not included", "Included"],
          ["Reporting", "Monthly", "Monthly", "Monthly"],
        ],
      },
    },
    {
      h: "Which SMO Package Should You Choose?",
      cards: [
        ["Choose Essential if", "You need a steady, professional presence and have no advertising budget yet. Five posts a month keeps a profile current. It will not produce fast growth by itself."],
        ["Choose Advanced if", "You have an offer worth promoting and money set aside for ads. You also need a page on your site where visitors can enquire or buy."],
        ["Choose Enterprise if", "Your website already gets regular visitors and you want to reach them again. Remarketing needs an audience, so it adds little to a new site."],
      ],
      after: ["Not sure? Start with the smaller plan. It is easier to add activity once you know which posts your audience responds to."],
    },
    {
      h: "Which Platforms Are Covered?",
      p: [
        "We work with Facebook, Instagram, LinkedIn, X, Pinterest and YouTube. The hours in each plan are listed per channel. Before you start, we confirm in writing how many channels are included and how posts are shared between them.",
      ],
      table: {
        caption: "Social media platforms and suitable content",
        head: ["Platform", "Suits", "Content that works"],
        rows: [
          ["Facebook", "Local services, retail, community groups", "Offers, events, customer questions"],
          ["Instagram", "Products, food, fashion, travel", "Photos, short video, stories"],
          ["LinkedIn", "B2B services, software, recruitment", "Expert advice, project lessons, company news"],
          ["X", "Technology, news, public figures", "Short updates and replies"],
          ["Pinterest", "Home, craft, weddings, fashion", "Guides and product images that link to your site"],
          ["YouTube", "Education, reviews, demonstrations", "Video you already have, with good titles and descriptions"],
        ],
      },
      after: ["We usually suggest one or two channels to begin with."],
    },
    {
      h: "What Happens Each Month",
      steps: [
        ["Plan", "We agree topics, offers and dates for the month ahead."],
        ["Create", "Graphics, captions and hashtags are prepared in your brand style."],
        ["Approve", "You check the content before it is published and tell us about any changes."],
        ["Publish and respond", "Posts go live and we take part in relevant conversations and groups."],
        ["Report", "You receive reach, engagement and click figures, with the plan for the next month."],
      ],
    },
    {
      h: "What We Need From You",
      list: [
        "Access to your pages through a business manager account",
        "Logo files, brand colors and any style rules",
        "Product photos, short clips or permission to use existing ones",
        "Offers, prices and dates that we can mention",
        "One person who can approve posts",
        "Fast answers when a customer asks something only you know",
        "For Advanced and Enterprise, access to Google Analytics and your ad accounts",
      ],
    },
    {
      h: "What Is Not Included",
      p: ["These items cost extra or need a separate agreement, so check them against your plans:"],
      list: [
        "Advertising spend, which you pay to the platforms",
        "Photo shoots and professional video production",
        "Influencer or creator fees",
        "Prizes and giveaway costs",
        "Paid stock images, music or software licenses",
        "Website changes and landing pages",
        "Answering customer messages for you, unless we agree it in writing",
      ],
    },
    {
      h: "How to Compare SMO Pricing",
      p: [
        "Low prices can hide small print. When comparing affordable SMO packages in the USA or elsewhere, ask how many original posts are created, how many channels they cover, whether replies are included, who owns the designs and accounts, and whether the fee includes ad spend. A plan that promises followers or viral reach should worry you, because nobody controls either.",
        "If you need advertising more than regular posts, compare our [PPC packages](/ppc-packages). For several brands or heavier production, ask about a custom [social media marketing](/services/social-media-marketing) plan.",
      ],
    },
  ],
  seo: [
    {
      h: "What Is Included in a Monthly SEO Package?",
      p: [
        "A monthly SEO package combines keyword research, on-page improvements, content, off-page activity and reporting for a fixed fee. Our four plans start at $349 per month (£269). They differ by the number of target keywords, landing pages and blog posts, how much off-page work is done, and how often you receive reports. No plan guarantees a ranking position.",
      ],
      table: {
        caption: "SEO package summary",
        head: ["", "Essential", "Advanced", "Professional", "Enterprise"],
        rows: [
          ["Monthly price", "$349 / £269", "$649 / £509", "$949 / £749", "$1,449 / £1,149"],
          ["Target keywords", "25", "40", "60", "100"],
          ["Landing pages", "5", "10", "15", "30"],
          ["Blog posts on your site", "2 per month", "3 per month", "4 per month", "5 per month"],
          ["Local profile work", "Not included", "Included", "Included", "Included"],
          ["AI search work (AEO and GEO)", "Not included", "Not included", "Included", "Included"],
          ["Most frequent report", "Monthly", "Twice a month", "Weekly", "Daily"],
        ],
      },
    },
    {
      h: "Which SEO Package Fits Your Business?",
      cards: [
        ["Essential", "A small website with a handful of services and modest competition."],
        ["Advanced", "A growing business that also needs local visibility and competitor research."],
        ["Professional", "An established site that wants more content and work on question-based and AI search."],
        ["Enterprise", "A large catalog, several locations or a national market."],
      ],
      after: ["If your site has serious technical problems, solve those first. A [technical SEO project](/services/technical-seo) may do more in the first months than a larger package."],
    },
    {
      h: "What to Expect Over the First Months",
      steps: [
        ["Month one", "Access, tracking, a baseline, a technical review and a keyword plan. Rankings rarely move much yet."],
        ["Months two and three", "Priority pages are improved, new content is published and off-page work begins."],
        ["Months four to six", "There is enough data to see which topics respond. Effort moves towards those pages."],
        ["After that", "Refreshing, expanding and defending the pages that bring enquiries."],
      ],
      after: ["Timing depends on your site, market and competitors. Treat this as a work plan, not a forecast."],
    },
    {
      h: "What You Provide, and What Costs Extra",
      p: ["We need access to your website, Search Console and analytics, a contact who can approve content, and honest answers about which services make money. These items are usually outside the monthly fee:"],
      list: [
        "Paid advertising",
        "Website redesigns, new features and platform migrations",
        "Paid press release distribution",
        "Professional photography or video",
        "Premium tools or plugins your site needs",
        "Translation into other languages",
      ],
    },
    {
      h: "How to Judge an SEO Package",
      p: [
        "Count useful work, not tasks. Two excellent pages that answer buyers' questions can be worth more than a long list of submissions. Ask to see the content before it is published, ask where links will come from, and check that reports cover enquiries as well as positions. The off-page figures in our table are upper limits across several activities. They are not a count of editorial links.",
        "Learn how we approach the work on our [SEO services page](/services/seo), or read about [AEO and GEO](/services/aeo-geo).",
      ],
    },
  ],
  ppc: [
    {
      h: "How Do PPC Management Packages Work?",
      p: [
        "You pay two separate amounts: a management fee to us and advertising spend to the networks. Our monthly fees are $349, $549, $749 or $949, with a one-time setup fee between $150 and $700. The right plan depends mainly on your monthly ad budget and which networks you use. Every plan includes conversion tracking, negative keywords and a monthly report.",
      ],
      table: {
        caption: "PPC package summary with fees and recommended ad budgets",
        head: ["", "Essential", "Advanced", "Professional", "Enterprise"],
        rows: [
          ["Management fee per month", "$349", "$549", "$749", "$949"],
          ["One-time setup", "$150", "$300", "$450", "$700"],
          ["Recommended ad budget per month", "$500 to $2,999", "$3,000 to $4,999", "$5,000 to $7,500", "$7,500 to $10,000"],
          ["Networks", "Google", "Google", "Google, Yahoo, LinkedIn", "Google, Yahoo, Facebook, LinkedIn"],
          ["Full optimizations per month", "1", "2", "3", "5"],
          ["Remarketing and monthly calls", "Not included", "Included", "Included", "Included"],
        ],
      },
    },
    {
      h: "An Example of the First Month's Cost",
      p: [
        "A business on PPC Essential with a $1,000 ad budget would plan for $349 management, $150 setup and $1,000 paid to Google: $1,499 in the first month. From the second month it would be $1,349 at the same ad budget. Taxes and any extra work are not included in this example.",
        "On a very small budget, the management fee can be larger than the ad spend. If that is your situation, improving the website or starting with [SEO](/seo-packages) may be a better use of the money.",
      ],
    },
    {
      h: "Are You Ready for Paid Ads?",
      list: [
        "You know what an enquiry or sale is worth to you",
        "The landing page loads quickly and matches the offer",
        "Forms and phone calls can be tracked",
        "Someone answers new enquiries the same day",
        "You can keep the budget running for several weeks",
        "Your industry is allowed to advertise on the network",
      ],
      after: ["If two or more of these are missing, fix them first. More traffic to a weak page only makes the problem more expensive."],
    },
    {
      h: "From Setup to Regular Management",
      steps: [
        ["Access and goals", "Ad accounts stay in your name. We agree what counts as a conversion."],
        ["Research", "Keywords, competitors, locations and the searches you do not want to pay for."],
        ["Build", "Campaigns, ad groups, ads, extensions and tracking are prepared for your approval."],
        ["Launch and learn", "Early data shows which searches and ads deserve more budget."],
        ["Optimize and report", "Bids, keywords and ads are adjusted on the schedule in your plan."],
      ],
    },
    {
      h: "What the Fee Does Not Cover",
      list: [
        "Money paid to Google, LinkedIn, Yahoo or Facebook",
        "Landing page design and website development",
        "Video production and photo shoots",
        "Networks not listed in your plan",
        "Call tracking or other third-party software",
        "Work caused by an account suspension that began before we started",
      ],
      after: ["We do not guarantee a number of leads or a cost per lead. Both depend on your market, offer, website and budget. For organic social activity, see [SMO packages](/smo-packages)."],
    },
  ],
  web: [
    {
      h: "What Do You Get With a Website Package?",
      p: [
        "Each package covers design, development, page content, hosting, an SSL certificate, email accounts, an admin panel and yearly maintenance hours. The main differences are the number of pages, the level of customization, ecommerce features and support. There is a one-time setup fee as well as the monthly or yearly price.",
      ],
      table: {
        caption: "Web design package summary",
        head: ["", "Essential", "Advanced", "Professional", "Enterprise"],
        rows: [
          ["One-time setup", "$249", "$349", "$449", "$549"],
          ["Pages", "Up to 10", "Up to 15", "Up to 30", "Up to 50"],
          ["Logo, AI chat, daily backups", "Not included", "Included", "Included", "Included"],
          ["Payment gateway", "Not included", "Not included", "Included", "Included"],
          ["Explainer video", "Not included", "Not included", "1 minute", "2 minutes"],
          ["Maintenance hours per year", "50", "75", "100", "200"],
          ["Email accounts", "5", "20", "50", "100"],
        ],
      },
      after: ["Before you order, ask us to confirm the billing period, minimum term and what happens to the website if you cancel. We will put the answers in writing."],
    },
    {
      h: "Package or Custom Project?",
      cards: [
        ["A package fits when", "You need a business website with familiar features, you are happy to work from a set list, and you want hosting and maintenance in one place."],
        ["A custom quote fits when", "You need customer accounts, complicated integrations, a large product catalog, a [CMS migration](/services/cms-migration) or a web application."],
      ],
      after: ["For custom work, see [web development](/services/web-development) or [ecommerce development](/services/ecommerce-development)."],
    },
    {
      h: "How Your Website Gets Built",
      steps: [
        ["Brief", "Your services, customers, examples you like and the action visitors should take."],
        ["Content", "You send facts, photos and any existing copy. We prepare the page content."],
        ["Design", "You review the layout and send one combined set of comments."],
        ["Build and test", "Pages, forms and mobile layouts are checked before launch."],
        ["Launch", "Domain, email, analytics and Search Console are set up, and you learn to use the admin panel."],
      ],
    },
    {
      h: "What We Need From You",
      list: [
        "Access to your domain name",
        "Logo and brand files, if you have them",
        "Accurate details of services, prices and locations",
        "Photos of your work, team or products",
        "One person to approve content and design",
        "Payment provider account, for packages with online payments",
      ],
    },
    {
      h: "What Is Not Included",
      list: [
        "Domain registration, unless agreed in writing",
        "Payment processing fees",
        "Premium plugins, apps or fonts you ask for",
        "Pages beyond the package limit",
        "Monthly SEO, advertising and social media work",
        "Legal documents and compliance advice",
        "Large feature changes after the design is approved",
      ],
      after: ["Need ongoing growth work? Compare our [SEO packages](/seo-packages). For a site that already exists, look at [website maintenance](/services/website-maintenance)."],
    },
  ],
};
