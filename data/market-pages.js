// Pages for markets where the buying questions genuinely differ. Canada, Singapore and the UAE
// have no page because we have nothing specific to say about them yet.
export const marketPages = [
  {
    slug: "white-label-development-australia",
    enquiry: "white-label",
    updated: "2026-12-30",
    name: "White Label Development for Australian Agencies",
    card: "Working hours, contracts and handovers for agencies in Australia.",
    serviceType: "White label software development",
    areaServed: "Australia",
    eyebrow: "For agencies in Australia",
    h1: "White Label Development for Australian Agencies",
    seoTitle: "White Label Development Australia | Agile Digital Edge",
    seoDescription:
      "White label web, WordPress, Shopify and app development for Australian agencies, from a team in India. See working-hour overlap, handovers and first steps.",
    intro:
      "Your Australian afternoon is our morning in Noida. That gives agencies in Sydney, Melbourne, Brisbane and Perth live time with our developers each working day, and progress that continues after your office closes.",
    cta: "Discuss an Agency Partnership",
    secondary: ["See the working-hour overlap", "#hours"],
    answer: [
      "Can an Australian agency outsource web development to India?",
      "Yes. An Australian agency can send design, WordPress, Shopify, web application or support work to an Indian development team and deliver it under its own brand. The afternoon overlap makes daily calls practical. Agree confidentiality, code ownership, privacy obligations, GST and tax treatment, acceptance rules and response times first, then begin with a small paid project.",
    ],
    sections: [
      {
        id: "hours",
        h: "How the hours line up",
        p: ["India uses one time zone, UTC+5:30, and does not change its clocks. The gap with south-eastern Australia therefore changes with daylight saving."],
        table: {
          caption: "Time difference between Australian cities and Noida, India",
          head: ["City", "Ahead of India", "10:00 am in Noida is"],
          rows: [
            ["Sydney and Melbourne, winter", "4 hours 30 minutes", "2:30 pm"],
            ["Sydney and Melbourne, daylight saving", "5 hours 30 minutes", "3:30 pm"],
            ["Brisbane", "4 hours 30 minutes", "2:30 pm"],
            ["Adelaide, winter", "4 hours", "2:00 pm"],
            ["Perth", "2 hours 30 minutes", "12:30 pm"],
          ],
        },
        after: ["Exact shared hours are agreed for each engagement. A useful routine is a short call after lunch in Australia, with written review notes sent before you finish."],
      },
      {
        h: "Work Australian agencies can hand over",
        cards: [
          ["WordPress and WooCommerce", "Builds, fixes and care plans. See [white label WordPress](/services/white-label-wordpress-development)."],
          ["Shopify", "Theme work, integrations and [custom apps](/services/shopify-app)."],
          ["Custom websites and apps", "[Next.js](/services/nextjs-development), React and [mobile](/services/mobile-app-development) projects."],
          ["Migrations", "[CMS moves](/services/cms-migration) with redirects and post-launch checks."],
          ["AI features", "[Automation](/services/ai-automation) and chatbots for your clients."],
          ["Overflow capacity", "[Dedicated developers](/services/hire-dedicated-developers) who work from your backlog."],
        ],
      },
      {
        h: "Points to check under Australian rules",
        p: ["This is a list for your own advisers, not legal or tax advice."],
        list: [
          "Privacy: Australian organizations can remain responsible when personal information is sent overseas. Avoid sharing it unless the task requires it",
          "GST and tax treatment of services bought from an overseas supplier",
          "Consumer law commitments you make to your client, which your supplier agreement should support",
          "Intellectual property assignment, including code written before a dispute or early exit",
          "Accessibility expectations, especially for government and education clients",
          "Data location clauses in your client's contract",
        ],
      },
      {
        h: "Avoiding the usual friction",
        table: {
          caption: "Common outsourcing problems and how to prevent them",
          head: ["Problem", "What prevents it"],
          rows: [
            ["A question costs a full day", "Send tasks before your lunch, so we can ask during the overlap"],
            ["The build does not match the design", "Agree mobile layouts and component states before coding"],
            ["Feedback arrives from four people", "One person at the agency combines it"],
            ["Friday launch goes wrong", "Launch early in the week, during shared hours"],
            ["Australian public holidays are missed", "Share both calendars at the start of each quarter"],
          ],
        },
      },
      {
        h: "A sensible first project",
        steps: [
          ["Choose something contained", "A landing page, a set of fixes or a small build with a real deadline and some slack."],
          ["Sign the basics", "NDA, scope, price, ownership and acceptance criteria."],
          ["Run it through your normal process", "Your tools, your quality checks, your client review."],
          ["Review honestly", "Compare estimate and actual time, and count how many corrections were needed."],
        ],
      },
      {
        h: "Where we are, and where we are not",
        p: ["Our team is based in Noida, India. We do not have an office or staff in Australia, and we will not suggest to your clients that we do. You decide how to describe your delivery team."],
      },
    ],
    faqs: [
      { question: "How much of the working day do we share?", answer: "The natural overlap is the Australian afternoon. The exact window depends on your city, daylight saving and the people on the project, so we confirm it before the start." },
      { question: "Can you quote in Australian dollars?", answer: "Ask when you enquire. Currency, payment terms and tax treatment are agreed before work begins." },
      { question: "Will our clients know you are involved?", answer: "Not from us. We work under your brand and do not contact your clients unless you ask. If your client contract requires you to disclose subcontractors, tell us and we will provide what you need." },
      { question: "Can you take on a project that is already late?", answer: "Sometimes. We need to see the code, the scope and the remaining tasks first. We will give a realistic view, even if it is not the date you hoped for." },
    ],
    related: ["/white-label-software-developer", "white-label-wordpress-development", "hire-dedicated-developers", "offshore-software-development"],
    articles: ["outsource-web-development-australian-agencies", "choose-white-label-development-partner-india"],
    closing: ["Tell us what is waiting in your queue", "Include your city, the type of work and the date it is due. We will suggest a first project and the shared hours we can offer."],
  },
  {
    slug: "white-label-development-usa",
    enquiry: "white-label",
    updated: "2026-12-30",
    name: "White Label Development for US Agencies",
    card: "Overnight progress, overlap hours and contracts for agencies in the US.",
    serviceType: "White label software development",
    areaServed: "United States",
    eyebrow: "For agencies in the United States",
    h1: "White Label Development for US Agencies",
    seoTitle: "White Label Development for US Agencies | Agile Digital Edge",
    seoDescription:
      "White label web, ecommerce and app development for US agencies. How overnight handoffs, overlap hours, contracts and scoping work with a team in India.",
    intro:
      "Send clear work at the end of your day and review progress the next morning. We build websites, stores and applications under your agency's brand, with an agreed daily window for live conversation.",
    cta: "Discuss an Agency Partnership",
    secondary: ["See how handoffs work", "#handoffs"],
    answer: [
      "How do US agencies work with a white-label development team in India?",
      "The agency owns the client, scope and approval. The Indian team estimates, builds and tests under the agency's brand. Because India is 9.5 to 13.5 hours ahead of the mainland US, most work happens overnight, with a short agreed overlap for calls. Success depends on written tasks, a shared tracker, clear acceptance criteria and a contract that covers confidentiality and ownership.",
    ],
    sections: [
      {
        id: "handoffs",
        h: "Making the time difference useful",
        table: {
          caption: "Time difference between US time zones and India",
          head: ["US time zone", "India is ahead by", "9:00 am there is"],
          rows: [
            ["Eastern", "9.5 hours in summer, 10.5 in winter", "6:30 pm or 7:30 pm in Noida"],
            ["Central", "10.5 or 11.5 hours", "7:30 pm or 8:30 pm"],
            ["Mountain", "11.5 or 12.5 hours", "8:30 pm or 9:30 pm"],
            ["Pacific", "12.5 or 13.5 hours", "9:30 pm or 10:30 pm"],
          ],
        },
        after: [
          "Live time has to be planned, because normal office hours barely touch. East Coast mornings are the easiest window. West Coast agencies usually rely more on written updates and a few scheduled calls each week.",
          "A good handoff includes the goal, a link to the design or page, acceptance criteria, access details and who to ask. A two-minute screen recording often replaces a meeting.",
        ],
      },
      {
        h: "When US agencies bring us in",
        cards: [
          ["A won project needs skills you lack", "A [Shopify app](/services/shopify-app), a [React](/services/react-development) portal or a difficult integration."],
          ["The team is full", "Overflow builds and support tickets while your staff focus on key accounts."],
          ["Hiring is not justified yet", "Test demand for a new service before adding a salary."],
          ["Clients need steady upkeep", "[Maintenance](/services/website-maintenance) across a group of websites."],
        ],
      },
      {
        h: "White label, contractor or new hire?",
        table: {
          caption: "White label partner, US contractor and new hire compared",
          head: ["", "White label partner", "US contractor", "New hire"],
          rows: [
            ["Best for", "Varied or uneven demand", "One skill for a short time", "Constant, core work"],
            ["Management", "Shared with the partner", "You manage directly", "You manage, train and retain"],
            ["Same-day conversation", "Within agreed overlap", "Usually easy", "Easy"],
            ["Range of skills", "Several roles", "One person", "One person"],
            ["Watch for", "Unclear briefs", "Availability and worker classification", "Fixed cost in quiet months"],
          ],
        },
      },
      {
        h: "Contract points to settle",
        p: ["Ask your attorney to review these. Requirements differ by state and by industry."],
        list: [
          "Assignment of intellectual property in writing, on payment or on creation",
          "Confidentiality that matches what you promised your client",
          "No contact with, or approach to, your clients",
          "Accessibility standard the work must meet, such as WCAG 2.2 AA",
          "Privacy and security terms for any personal, health or payment data",
          "Warranty period for defects and how change requests are priced",
          "Termination, handover and return of access",
        ],
      },
      {
        h: "Pricing the work for your client",
        p: [
          "Do not simply add a margin to our figure. Your quote should also cover strategy, project management, quality review, client meetings and risk. We provide an estimate with assumptions and exclusions, so you can see what may change. For ongoing work, a monthly dedicated developer is easier to budget for than a series of small quotes.",
        ],
      },
      {
        h: "Location and mail",
        p: ["Our team works from Noida, India. The New York address on our site is for mail only and is not an office. We say so because agencies should know exactly who they are contracting with."],
      },
    ],
    faqs: [
      { question: "Can your developers join calls with our clients?", answer: "Yes, if you invite them. They can attend as part of your team or stay behind the scenes, with notes prepared for you." },
      { question: "Will someone be available during US hours?", answer: "An overlap is agreed before we start. It depends on your time zone and the engagement. If you need cover across the full US day, raise it early, since it affects staffing and cost." },
      { question: "Can we start with one project?", answer: "Yes. A contained first project is the best way to test estimates, communication and quality before you rely on us for a larger account." },
      { question: "Do you sign NDAs?", answer: "Yes. An NDA can be signed before you share client or project details." },
    ],
    related: ["/white-label-software-developer", "hire-dedicated-developers", "shopify-development", "offshore-software-development"],
    articles: ["scale-digital-agency-without-hiring-developers", "white-label-vs-in-house-development", "offshore-development-costs-india-us-businesses"],
    closing: ["Send us a project you would normally turn down", "Tell us what the client needs, your time zone and the deadline. We will say if it is realistic and what we need to estimate it."],
  },
  {
    slug: "white-label-development-uk",
    enquiry: "white-label",
    updated: "2026-12-30",
    name: "White Label Development for UK Agencies",
    card: "Morning overlap, UK GDPR questions and contracts for agencies in the UK.",
    serviceType: "White label software development",
    areaServed: "United Kingdom",
    eyebrow: "For agencies in the United Kingdom",
    h1: "White Label Development for UK Agencies",
    seoTitle: "White Label Development for UK Agencies | Agile Digital Edge",
    seoDescription:
      "White label web, WordPress and ecommerce development for UK agencies. Morning overlap with India, data protection questions, contracts and first projects.",
    intro:
      "UK agencies share most of the morning with our team in Noida. You can brief at nine, answer questions before lunch and still have work moving through your afternoon meetings.",
    cta: "Discuss an Agency Partnership",
    secondary: ["See data protection points", "#data"],
    answer: [
      "How can a UK agency use a white-label development partner in India?",
      "A UK agency keeps the client relationship, creative direction and final approval, while the Indian partner builds and tests under the agency's name. India is 4.5 hours ahead during British Summer Time and 5.5 hours ahead in winter, which leaves several shared morning hours. If personal data is involved, the agency also needs suitable UK GDPR terms and transfer safeguards.",
    ],
    sections: [
      {
        h: "A working day with a UK agency",
        table: {
          caption: "Example working day for a UK agency and a team in Noida during British Summer Time",
          head: ["UK time", "Noida time", "What happens"],
          rows: [
            ["9:00 am", "1:30 pm", "Short call: progress, questions, priorities"],
            ["9:30 am to 1:00 pm", "2:00 pm to 5:30 pm", "Live chat, reviews and fixes"],
            ["1:00 pm to 2:30 pm", "5:30 pm to 7:00 pm", "Handover note and staging link"],
            ["Afternoon", "Evening", "You review and leave comments for the next morning"],
          ],
        },
        after: ["This is an example. In winter the overlap is an hour shorter. Actual hours are agreed for each engagement."],
      },
      {
        id: "data",
        h: "Data protection questions to settle first",
        p: ["Most website builds do not need real customer data, and the safest route is not to share it. When it is needed, talk to your data protection adviser about these points:"],
        list: [
          "Who is the controller, and who are the processor and sub-processor",
          "A written processing agreement with clear instructions",
          "A valid mechanism for transferring data from the UK to India",
          "Whether your client has to approve a sub-processor",
          "Masked or sample data for staging sites",
          "Named accounts, limited access and a removal process",
          "Cookie consent for analytics and marketing tags",
        ],
        after: ["The Information Commissioner's Office publishes current guidance on international transfers."],
      },
      {
        h: "What UK agencies can pass to us",
        cards: [
          ["WordPress builds", "Editable themes from your designs. See [white label WordPress](/services/white-label-wordpress-development)."],
          ["Ecommerce", "[Shopify](/services/shopify-development), [WooCommerce](/services/woocommerce-development) and BigCommerce work, including VAT display and delivery rules."],
          ["Accessible front ends", "Work tested against the WCAG level you specify, with known issues listed."],
          ["Rescue work", "Undocumented sites, failed updates and builds that stalled."],
          ["CMS migration", "[Content, redirects and testing](/services/cms-migration) for complex moves."],
          ["Longer-term capacity", "[Dedicated developers](/services/hire-dedicated-developers) on a monthly arrangement."],
        ],
      },
      {
        h: "Fixed price or monthly capacity?",
        p: [
          "Use a fixed price when the design is approved and the requirements are stable. It gives you a figure to build into a client proposal. Use monthly capacity when several small jobs compete for time, or when clients often change direction. Many agencies combine them: monthly hours for support, and separate quotes for larger builds.",
          "Ask your accountant about VAT on services from an overseas supplier, and about any rules that apply to your contract.",
        ],
      },
      {
        h: "What a clear brief looks like",
        steps: [
          ["The result", "What the page or feature must let someone do."],
          ["The limits", "Platform, browsers, accessibility level, brand rules and deadline."],
          ["The content", "Final copy and images, or a date when they will arrive."],
          ["The test", "How you will decide that it is finished."],
        ],
      },
      {
        h: "Our location",
        p: ["We are based in Noida, India, and work with UK agencies remotely. We do not have a UK office."],
      },
    ],
    faqs: [
      { question: "How many hours overlap with the UK?", answer: "The natural overlap is the UK morning. The exact window depends on the time of year and the team assigned, and is agreed before the project." },
      { question: "Can you follow British spelling and formats?", answer: "Yes. Tell us which style guide, date format and currency rules the client uses, and we will apply them in the interface and content." },
      { question: "Will you sign our subcontractor agreement?", answer: "We can review it. Confidentiality, ownership, data protection and liability should be agreed before we receive client material." },
      { question: "Do you work directly with your agencies' clients?", answer: "Only when the agency asks us to. Otherwise all communication goes through you." },
    ],
    related: ["/white-label-software-developer", "white-label-wordpress-development", "woocommerce-development", "hire-dedicated-developers"],
    articles: ["choose-white-label-development-partner-india", "white-label-vs-in-house-development"],
    closing: ["Test us with one piece of client work", "Send a brief and the date you need it. We will reply with questions, an estimate and the hours we can share."],
  },
];

export const marketPageBySlug = Object.fromEntries(marketPages.map((page) => [page.slug, page]));
