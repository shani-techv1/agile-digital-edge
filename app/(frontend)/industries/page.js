import Link from "next/link";
import Breadcrumbs from "../../../components/seo/Breadcrumbs";
import EmptyHub from "../../../components/seo/EmptyHub";
import JsonLd from "../../../components/seo/JsonLd";
import { findPublished, readGlobal } from "../../../lib/content";
import { getHubAvailability } from "../../../lib/hubs";
import { metadataFromDoc } from "../../../lib/seo";
import { breadcrumbSchema } from "../../../lib/schema";

export const revalidate = 60;

const fallback = {
  heading: "Industries we build for",
  intro:
    "We design, migrate, and support ecommerce stores and websites for businesses in different industries.",
  supporting:
    "Tell us about your market, and we will explain how we would approach your project.",
};

const starterLinks = [
  { href: "/work", title: "Industries and selected work", description: "See the industries we serve and recent projects." },
  { href: "/services", title: "Our services", description: "Ecommerce, Shopify apps, web development, design, and marketing." },
];

export async function generateMetadata() {
  const [global, hubs] = await Promise.all([readGlobal("industriesHub"), getHubAvailability()]);
  return metadataFromDoc(global, {
    path: "/industries",
    fallbackTitle: "Ecommerce Industries | Agile Digital Edge",
    fallbackDescription: fallback.intro,
    noindex: !hubs.industries,
  });
}

export default async function IndustriesPage() {
  const [global, industries] = await Promise.all([
    readGlobal("industriesHub"),
    findPublished("industries").catch(() => ({ docs: [] })),
  ]);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
  ];

  return (
    <article className="bg-black text-white">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <div className="container mx-auto px-6 pt-32 pb-20">
        <Breadcrumbs items={crumbs} />
        <h1 className="max-w-4xl text-4xl font-bold md:text-6xl">{global?.heading || fallback.heading}</h1>
        <p className="mt-6 max-w-3xl text-lg text-neutral-300">{global?.intro || fallback.intro}</p>
        <p className="mt-4 max-w-3xl text-neutral-400">{global?.supporting || fallback.supporting}</p>
        {industries.docs?.length ? (
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {industries.docs.map((industry) => (
              <li key={industry.id}>
                <Link href={`/industries/${industry.slug}`} className="block rounded-2xl border border-white/10 p-6 hover:border-white/30">
                  <h2 className="text-2xl font-semibold">{industry.title}</h2>
                  {industry.summary ? <p className="mt-3 text-neutral-400">{industry.summary}</p> : null}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyHub links={starterLinks} />
        )}
      </div>
    </article>
  );
}
