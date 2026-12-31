import { caseStudies } from "../../data/case-studies";
import { company } from "../../data/company";
import { marketLinks, rescueLinks, serviceGroups } from "../../data/site-pages";
import { absoluteUrl } from "../../lib/seo";

export const dynamic = "force-static";

// An optional plain-text guide to the site for tools that read it. It repeats public facts only.
// Search engines do not need it, so nothing important should exist here and nowhere else.
export function GET() {
  const list = (items) => items.map((item) => `- [${item.title}](${absoluteUrl(item.href)}): ${item.description}`).join("\n");
  const body = `# ${company.name}

> ${company.description}

- Legal name: ${company.legalName}
- Location: ${company.addressDisplay}
- Works remotely with clients in: United States, Australia, United Kingdom and Canada
- Email: ${company.email}

${serviceGroups.map((group) => `## ${group.title}\n\n${list(group.items)}`).join("\n\n")}

## Help with projects started using AI tools

${list(rescueLinks)}

## White label development by market

${list(marketLinks)}

## Pricing and company

- [Web design packages](${absoluteUrl("/web-packages")})
- [SEO packages](${absoluteUrl("/seo-packages")})
- [PPC packages](${absoluteUrl("/ppc-packages")})
- [SMO packages](${absoluteUrl("/smo-packages")})
- [About](${absoluteUrl("/about")})
- [Case studies](${absoluteUrl("/case-studies")})
${caseStudies.map((story) => `- [${story.client}: ${story.title}](${absoluteUrl(`/case-studies/${story.slug}`)})`).join("\n")}
- [Careers](${absoluteUrl("/careers")})
- [Refer and Earn](${absoluteUrl("/refer-and-earn")})
- [Contact](${absoluteUrl("/contact")})
- [Blog](https://blog.agiledigitaledge.com)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
