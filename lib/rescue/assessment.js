import { HELP_TYPES, PROBLEMS, PROJECT_TYPES, TOOLS, labelOf } from "../../data/rescue/options";

const AREAS = {
  code: { service: "AI-Generated Code Fixing", specialist: "Full-stack developer", path: "/ai-project-rescue/ai-generated-code-fixing" },
  website: { service: "Website Completion", specialist: "Front-end developer", path: "/ai-project-rescue/website-completion" },
  backend: { service: "Backend Integration and Application Review", specialist: "Full-stack developer", path: "/ai-project-rescue/app-completion" },
  payments: { service: "Payment Integration", specialist: "Back-end or ecommerce developer", path: "/ai-project-rescue/app-completion" },
  completion: { service: "Project Completion", specialist: "Full-stack developer", path: "/ai-project-rescue/app-completion" },
  mobile: { service: "App Completion and Store Release", specialist: "Mobile app developer", path: "/ai-project-rescue/app-completion" },
  deployment: { service: "Hosting and Deployment Help", specialist: "Deployment and hosting specialist", path: "/ai-project-rescue/website-deployment-help" },
  performance: { service: "Performance Review", specialist: "Web performance developer", path: "/ai-project-rescue/ai-generated-code-fixing" },
  store: { service: "Ecommerce Support", specialist: "Ecommerce developer", path: "/services/shopify-development" },
  seo: { service: "SEO for AI-Built Websites", specialist: "Technical SEO specialist", path: "/ai-project-rescue/ai-website-seo" },
  content: { service: "AI Content Improvement", specialist: "SEO content editor", path: "/ai-project-rescue/ai-content-optimisation" },
  automation: { service: "Automation Troubleshooting", specialist: "Automation developer", path: "/ai-project-rescue/automation-troubleshooting" },
  review: { service: "Project Review", specialist: "Senior developer", path: "/ai-project-rescue/ai-generated-code-fixing" },
};

// When several problems are chosen, the one that blocks the others is handled first.
const ORDER = ["code", "backend", "payments", "deployment", "mobile", "automation", "store", "completion", "website", "performance", "seo", "content", "review"];

// Fixed rules only. This reads the visitor's answers and nothing else, so the page must always
// describe it as preliminary.
export function assess({ projectType, tools = [], problems = [], help }) {
  const areas = problems.map((id) => PROBLEMS[id]?.area).filter(Boolean);
  const area = ORDER.find((name) => areas.includes(name)) || (help === "traffic" ? "seo" : "review");
  const known = tools.filter((id) => !["other", "unsure"].includes(id)).map((id) => labelOf(TOOLS, id));
  const project = labelOf(PROJECT_TYPES, projectType) || "Project";
  return {
    project: known.length ? `${project} made with ${joinWords(known)}` : project,
    issue: problems.length ? joinWords(problems.map((id) => PROBLEMS[id].label)) : "Described in your own words",
    ...AREAS[area],
    nextStep: HELP_TYPES.find((item) => item.id === help)?.nextStep || "Talk through the issue with a specialist",
  };
}

export function joinWords(words) {
  if (words.length < 2) return words[0] || "";
  return `${words.slice(0, -1).join(", ")} and ${words.at(-1)}`;
}
