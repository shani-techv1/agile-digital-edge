// Content for /services/seo. Links inside cards point to related pages on this site.
export const seoServices = [
  {
    title: "Technical SEO",
    description: "Improve the technical foundation of your website so search engines can discover, crawl and understand your pages.",
    items: [
      "Website crawling and indexing checks",
      "XML sitemap and robots.txt review",
      "Canonical URL implementation",
      "Broken link and redirect analysis",
      "Website architecture improvements",
      "Mobile usability and Core Web Vitals review",
      "Structured data implementation where relevant",
    ],
    link: { href: "/services/web-development", label: "See web development" },
  },
  {
    title: "On-Page SEO",
    description: "Make your website pages more relevant, useful and easy to understand for visitors and search engines.",
    items: [
      "Keyword and search intent research",
      "SEO titles and meta descriptions",
      "Heading structure optimization",
      "Content and page relevance improvements",
      "Image optimization and descriptive alt text",
      "Internal linking strategy",
      "URL structure recommendations",
    ],
  },
  {
    title: "Ecommerce SEO",
    description: "Help shoppers find your products by improving how your product and category pages appear in search.",
    items: [
      "Product and category page optimization",
      "Ecommerce keyword research",
      "Product titles and descriptions",
      "Product structured data",
      "Faceted navigation and duplicate URL review",
      "Internal linking and site architecture",
      "Ecommerce technical SEO",
    ],
    note: "We support stores built with Shopify, WooCommerce and other platforms, depending on their technical requirements.",
    link: { href: "/services/ecommerce-development", label: "See ecommerce development" },
  },
  {
    title: "Local SEO",
    description: "Improve your visibility when potential customers search for relevant services in your target locations.",
    items: [
      "Google Business Profile optimization",
      "Local keyword research",
      "Business information consistency",
      "Location page recommendations",
      "Local content strategy",
      "Review and reputation management guidance",
    ],
  },
  {
    title: "Content SEO",
    description: "Create useful, relevant content that answers customer questions and supports your business objectives.",
    items: [
      "Content audits and topic research",
      "Search intent analysis",
      "Service page optimization",
      "Blog and resource planning",
      "Topic cluster development",
      "Content refresh recommendations",
      "Editorial quality and originality review",
    ],
    link: { href: "/services/content-creation", label: "See content creation" },
  },
  {
    title: "Off-Page SEO",
    description: "Strengthen your website's authority through relevant, trustworthy and ethical off-page activities.",
    items: [
      "Backlink profile analysis",
      "Competitor backlink research",
      "Relevant outreach opportunities",
      "Digital PR opportunities",
      "Brand mention monitoring",
      "Toxic link investigation where appropriate",
    ],
    note: "We focus on relevance and quality rather than artificial backlink volume or guaranteed link placements.",
  },
];

export const aiSearch = {
  title: "AI Search Optimization (GEO and AEO)",
  description: "Help your brand create useful, clearly structured information that can be discovered across evolving search experiences.",
  definitions: [
    {
      term: "Generative Engine Optimization (GEO)",
      text: "Improves how your brand and content may be discovered and referenced in generative search experiences.",
    },
    {
      term: "Answer Engine Optimization (AEO)",
      text: "Provides clear, accurate answers to the questions your potential customers ask.",
    },
  ],
  items: [
    "Clear explanations of your services and expertise",
    "Helpful answers to relevant customer questions",
    "Original insights and useful supporting information",
    "Consistent business and brand information",
    "Strong internal linking and crawlable content",
    "Monitoring search visibility and brand discovery opportunities",
  ],
  note: "We focus on improving discoverability, not promising placement in ChatGPT, Gemini, Perplexity or Google's AI experiences.",
};

export const seoProcess = [
  { title: "Website SEO Audit", text: "Review website structure, technical issues, content quality, indexing and current organic performance." },
  { title: "Keyword and Competitor Research", text: "Identify relevant search terms, user intent, competitor content and opportunities for your business." },
  { title: "SEO Strategy", text: "Create a prioritized roadmap based on your website condition, target audience and business objectives." },
  { title: "Implementation", text: "Work on technical SEO, page optimization, content improvements and internal linking." },
  { title: "Performance Monitoring", text: "Track organic visibility, impressions, clicks, keyword trends and relevant conversions." },
  { title: "Continuous Improvement", text: "Review performance and refine the strategy as search behavior, competition and business priorities change." },
];

export const seoReasons = [
  { title: "Business-focused strategy", text: "SEO priorities connected to your products, services and target audience." },
  { title: "Technical understanding", text: "SEO recommendations that consider website structure and development." },
  { title: "Useful content", text: "Original, relevant content built around customer needs." },
  { title: "Transparent communication", text: "Clear priorities, implementation updates and performance reporting." },
  { title: "Continuous optimization", text: "Ongoing improvements based on performance data." },
];

export const seoAudiences = [
  { title: "Ecommerce businesses", text: "Product discovery, category visibility and shopping journeys.", link: { href: "/free-ecommerce-audit", label: "Get a free ecommerce audit" } },
  { title: "B2B companies", text: "Service visibility, industry topics and qualified enquiries." },
  { title: "Startups", text: "Search foundations, content planning and organic growth opportunities." },
  { title: "Agencies and partners", text: "Development-aware SEO support and collaborative delivery.", link: { href: "/white-label-software-developer", label: "See white label services" } },
  { title: "Established businesses", text: "Technical improvements, content expansion and competitive analysis." },
];

export const seoServiceFaqs = [
  {
    question: "What are SEO services?",
    answer: "SEO services improve a website's visibility in unpaid search results. They can include technical SEO, keyword research, on-page optimization, content improvements, link analysis and performance monitoring.",
  },
  {
    question: "What is the difference between traditional SEO and AI SEO?",
    answer: "Traditional SEO focuses on improving visibility in search engine results. AI search optimization also considers how useful, accurate and accessible your information is across AI-powered search experiences. Both rely on strong website foundations and valuable content.",
  },
  {
    question: "What is GEO in SEO?",
    answer: "Generative Engine Optimization (GEO) is an approach to improving the discoverability and presentation of your brand's information in generative AI search experiences. It emphasizes useful content, clarity, accuracy and brand credibility.",
  },
  {
    question: "What is Answer Engine Optimization (AEO)?",
    answer: "Answer Engine Optimization (AEO) focuses on making content useful for questions that people ask search engines and answer platforms. It includes clear explanations, relevant headings and accurate answers.",
  },
  {
    question: "How long does SEO take to show results?",
    answer: "SEO timelines vary depending on competition, website condition, industry, content quality and implementation. Some technical improvements can be processed sooner, while meaningful organic growth often takes several months. No specific ranking timeline can be guaranteed.",
  },
  {
    question: "Do you provide ecommerce SEO?",
    answer: "Yes. Ecommerce SEO can include product and category optimization, technical SEO, internal linking, structured data and search intent research for platforms such as Shopify and WooCommerce.",
  },
  {
    question: "Can you guarantee Google rankings or AI search placement?",
    answer: "No responsible SEO strategy can guarantee specific rankings or AI search placements. Our focus is on improving website quality, search accessibility, relevance and measurable organic performance.",
  },
];
