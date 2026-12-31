// Choices shown in the AI Project Rescue form. The form, its server-side validation, the
// preliminary assessment and the emails all read from here.
export const PROJECT_TYPES = [
  { id: "website", label: "Website", group: "website" },
  { id: "web-app", label: "Web Application", group: "app" },
  { id: "mobile-app", label: "Mobile Application", group: "app" },
  { id: "store", label: "Ecommerce Store", group: "store" },
  { id: "ai-app", label: "AI Application", group: "app" },
  { id: "landing-page", label: "Landing Page", group: "website" },
  { id: "seo", label: "SEO and Google Ranking", group: "seo" },
  { id: "content", label: "Content Creation", group: "content" },
  { id: "automation", label: "Business Automation", group: "automation" },
  { id: "backend", label: "Backend and Database", group: "backend" },
  { id: "hosting", label: "Hosting and Deployment", group: "hosting" },
  { id: "other", label: "Something Else", group: "general" },
];

export const TOOL_GROUPS = [
  {
    id: "ai_coding",
    label: "AI coding tools",
    tools: [
      ["chatgpt", "ChatGPT"], ["claude", "Claude"], ["claude-code", "Claude Code"], ["cursor", "Cursor"],
      ["lovable", "Lovable"], ["bolt", "Bolt.new"], ["replit", "Replit"], ["v0", "Vercel v0"],
      ["gemini", "Google Gemini"], ["ai-studio", "Google AI Studio"], ["copilot", "GitHub Copilot"], ["windsurf", "Windsurf"],
    ],
  },
  {
    id: "website_builder",
    label: "Website and store builders",
    tools: [
      ["wordpress", "WordPress"], ["elementor", "Elementor"], ["shopify", "Shopify"],
      ["webflow", "Webflow"], ["wix", "Wix"], ["framer", "Framer"],
    ],
  },
  {
    id: "no_code_backend",
    label: "App builders and databases",
    tools: [["bubble", "Bubble"], ["flutterflow", "FlutterFlow"], ["firebase", "Firebase"], ["supabase", "Supabase"]],
  },
  { id: "automation", label: "Automation tools", tools: [["n8n", "n8n"], ["zapier", "Zapier"], ["make", "Make"]] },
  { id: "other", label: "Something else", tools: [["other", "Other"], ["unsure", "I'm not sure"]] },
];

export const TOOLS = TOOL_GROUPS.flatMap((group) => group.tools.map(([id, label]) => ({ id, label, group: group.id })));

// `area` picks the suggested service in lib/rescue/assessment.js.
export const PROBLEMS = {
  "site-broken": { label: "Website is not working", area: "code" },
  "design-incomplete": { label: "Design is incomplete", area: "website" },
  "mobile-layout": { label: "Mobile layout is broken", area: "website" },
  "contact-form": { label: "Contact form is not working", area: "backend" },
  "site-slow": { label: "Website is loading slowly", area: "performance" },
  domain: { label: "Domain connection issue", area: "deployment" },
  "hosting-issue": { label: "Hosting issue", area: "deployment" },
  "more-features": { label: "Need additional features", area: "completion" },
  "finish-website": { label: "Need full website completion", area: "website" },

  login: { label: "Login and authentication issues", area: "backend" },
  "backend-integration": { label: "Backend integration", area: "backend" },
  database: { label: "Database connection", area: "backend" },
  api: { label: "API integration", area: "backend" },
  payments: { label: "Payment gateway", area: "payments" },
  "code-errors": { label: "Code errors", area: "code" },
  "app-slow": { label: "Performance issues", area: "performance" },
  deployment: { label: "Deployment failure", area: "deployment" },
  "finish-app": { label: "Application completion", area: "completion" },
  "app-store": { label: "App store publishing", area: "mobile" },
  "code-review": { label: "Review before launch", area: "review" },

  "not-on-google": { label: "Website is not appearing on Google", area: "seo" },
  "not-indexed": { label: "Pages are not indexed", area: "seo" },
  "no-clicks": { label: "Website has impressions but no clicks", area: "seo" },
  "ai-content": { label: "AI content is not ranking", area: "content" },
  "technical-seo": { label: "Need technical SEO improvements", area: "seo" },
  "local-seo": { label: "Need local SEO", area: "seo" },
  "international-seo": { label: "Need international SEO", area: "seo" },
  "ai-visibility": { label: "Need AI search visibility", area: "seo" },

  "content-quality": { label: "Content sounds generic or repetitive", area: "content" },
  "content-facts": { label: "Facts need checking", area: "content" },
  "content-plan": { label: "Not sure what to publish", area: "content" },

  checkout: { label: "Checkout problems", area: "payments" },
  "product-management": { label: "Product management issues", area: "store" },
  "payment-integration": { label: "Payment integration", area: "payments" },
  shipping: { label: "Shipping integration", area: "store" },
  "store-features": { label: "Custom functionality", area: "store" },
  theme: { label: "Theme customisation", area: "store" },
  "store-launch": { label: "Store launch assistance", area: "store" },

  "workflow-failing": { label: "Workflow is failing", area: "automation" },
  "api-connection": { label: "API connection issues", area: "automation" },
  "wrong-data": { label: "Incorrect data processing", area: "automation" },
  "ai-step": { label: "AI integration problems", area: "automation" },
  crm: { label: "CRM integration", area: "automation" },
  "email-automation": { label: "Email automation", area: "automation" },
  "finish-workflow": { label: "Workflow completion", area: "automation" },

  "email-delivery": { label: "Emails are not being sent", area: "deployment" },
  "works-locally": { label: "Works on my computer, fails online", area: "deployment" },

  other: { label: "Other", area: "review" },
  unsure: { label: "I'm not sure", area: "review" },
};

const PROBLEM_GROUPS = {
  website: ["site-broken", "design-incomplete", "mobile-layout", "contact-form", "site-slow", "domain", "hosting-issue", "more-features", "finish-website", "code-review"],
  app: ["login", "backend-integration", "database", "api", "payments", "code-errors", "app-slow", "deployment", "finish-app", "app-store", "code-review"],
  seo: ["not-on-google", "not-indexed", "no-clicks", "ai-content", "technical-seo", "local-seo", "international-seo", "ai-visibility"],
  content: ["content-quality", "content-facts", "ai-content", "content-plan", "ai-visibility"],
  store: ["checkout", "product-management", "payment-integration", "shipping", "store-features", "theme", "store-launch"],
  automation: ["workflow-failing", "api-connection", "wrong-data", "ai-step", "crm", "email-automation", "finish-workflow"],
  backend: ["login", "database", "backend-integration", "api", "payments", "code-errors", "app-slow"],
  hosting: ["works-locally", "deployment", "domain", "hosting-issue", "email-delivery", "app-store"],
  general: ["code-errors", "deployment", "finish-app", "more-features", "code-review"],
};

export function problemsFor(projectType) {
  const group = PROJECT_TYPES.find((type) => type.id === projectType)?.group || "general";
  return [...PROBLEM_GROUPS[group], "other", "unsure"].map((id) => ({ id, label: PROBLEMS[id].label }));
}

export const HELP_TYPES = [
  { id: "understand", label: "Help me understand the problem", nextStep: "Talk through the issue with a specialist" },
  { id: "fix", label: "Fix a specific issue", nextStep: "Confirm the cause, then request an estimate for the fix" },
  { id: "complete", label: "Complete my existing project", nextStep: "Review what exists and agree the remaining work" },
  { id: "review", label: "Review my code or website", nextStep: "Agree the review scope and safe access" },
  { id: "launch", label: "Help me launch my project", nextStep: "Go through a launch checklist together" },
  { id: "traffic", label: "Improve my SEO and traffic", nextStep: "Check indexing, content and search data" },
  { id: "support", label: "Provide ongoing technical support", nextStep: "Discuss what needs regular attention" },
  { id: "recommend", label: "Recommend the best solution", nextStep: "Compare repair, completion and rebuild options" },
];

export const RESCUE_TIMELINES = ["As soon as possible", "Within 2 weeks", "Within 1 month", "1 to 3 months", "No fixed date"];

export const labelOf = (list, id) => list.find((item) => item.id === id)?.label || "";

export const MAX_SCREENSHOTS = 3;
export const MAX_SCREENSHOT_BYTES = 5 * 1024 * 1024;
export const SCREENSHOT_TYPES = ["image/png", "image/jpeg", "image/webp"];

// Builds a link that opens the form with answers already chosen.
export function explainLink({ project, problem, tool } = {}, path = "") {
  const params = new URLSearchParams();
  if (project) params.set("project", project);
  if (tool) params.set("tool", tool);
  if (problem) params.set("problem", problem);
  const query = params.toString();
  return `${path}#explain${query ? `&${query}` : ""}`;
}

export function readExplainLink(hash) {
  if (!/^#explain(&|$)/.test(hash)) return null;
  const params = new URLSearchParams(hash.replace(/^#explain&?/, ""));
  const project = PROJECT_TYPES.some((type) => type.id === params.get("project")) ? params.get("project") : "";
  const tool = TOOLS.some((item) => item.id === params.get("tool")) ? params.get("tool") : "";
  const problem = project && problemsFor(project).some((item) => item.id === params.get("problem")) ? params.get("problem") : "";
  return { project, tool, problem };
}
