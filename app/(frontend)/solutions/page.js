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
  heading: "Ecommerce solutions",
  intro:
    "Development, migration, and support for Shopify, BigCommerce, and WooCommerce stores.",
  supporting:
    "Choose the option closest to your project, or contact us and we will point you in the right direction.",
};

const starterLinks = [
  { href: "/services/ecommerce-development", title: "Ecommerce development", description: "New builds, redesigns, and migrations on Shopify, BigCommerce, and WooCommerce." },
  { href: "/services/shopify-app", title: "Shopify app development", description: "Public and custom apps, checkout extensions, and integrations." },
  { href: "/white-label-software-developer", title: "White label development", description: "A development team for agencies, working under your brand." },
  { href: "/free-ecommerce-audit", title: "Free ecommerce audit", description: "Tell us about your store and get a practical next step." },
];

export async function generateMetadata() {
  const [global, hubs] = await Promise.all([readGlobal("solutionsHub"), getHubAvailability()]);
  return metadataFromDoc(global, {
    path: "/solutions",
    fallbackTitle: "Ecommerce Solutions | Agile Digital Edge",
    fallbackDescription: fallback.intro,
    noindex: !hubs.solutions,
  });
}

export default async function SolutionsPage() {
  const [global, pages] = await Promise.all([
    readGlobal("solutionsHub"),
    findPublished("landingPages", { showOnSolutionsHub: { equals: true } }).catch(() => ({ docs: [] })),
  ]);
  const heading = global?.heading || fallback.heading;
  const intro = global?.intro || fallback.intro;
  const supporting = global?.supporting || fallback.supporting;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
  ];

  return (
    <article className="bg-black text-white">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <div className="container mx-auto px-6 pt-32 pb-20">
        <Breadcrumbs items={crumbs} />
        <h1 className="max-w-4xl text-4xl font-bold md:text-6xl">{heading}</h1>
        <p className="mt-6 max-w-3xl text-lg text-neutral-300">{intro}</p>
        <p className="mt-4 max-w-3xl text-neutral-400">{supporting}</p>
        {pages.docs?.length ? (
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {pages.docs.map((page) => (
              <li key={page.id}>
                <Link href={`/${page.slug}`} className="block rounded-2xl border border-white/10 p-6 hover:border-white/30">
                  <h2 className="text-2xl font-semibold">{page.title}</h2>
                  {page.hero?.subheading ? <p className="mt-3 text-neutral-400">{page.hero.subheading}</p> : null}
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
