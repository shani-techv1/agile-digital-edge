import { getBaseUrl } from "../lib/seo";

// Every crawler gets the same access, including AI search crawlers (OAI-SearchBot, PerplexityBot)
// and model-training crawlers (GPTBot, Google-Extended). To opt out of training without leaving
// AI search, add a rule for the training user agents only. See docs/seo/AI-SEARCH-OPTIMISATION.md.
export default function robots() {
  const baseUrl = getBaseUrl();

  return {
    rules: {
      userAgent: "*",
      // CMS uploads are served from /api/media, so images need an exception to the /api/ rule.
      allow: ["/", "/api/media/file/"],
      disallow: ["/api/", "/admin"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
