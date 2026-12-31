import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "../../../components/seo/Breadcrumbs";
import JsonLd from "../../../components/seo/JsonLd";
import { findPublished } from "../../../lib/content";
import { buildMetadata } from "../../../lib/seo";
import { caseStudies, caseStudyBySlug } from "../../../data/case-studies";
import { isAnonymised } from "../../../data/anonymised-case-studies";
import { breadcrumbSchema } from "../../../lib/schema";

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "Website, Store and App Case Studies | Agile Digital Edge",
  description: "See client projects in Shopify, WordPress, BigCommerce and Next.js: custom apps, store redesigns, platform migrations, booking systems and faster websites.",
  path: "/case-studies",
});

export default async function CaseStudiesPage() {
  const result = await findPublished("caseStudies").catch(() => ({ docs: [] }));
  const stories = result.docs.filter((story) => !caseStudyBySlug[story.slug]);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Case studies", path: "/case-studies" },
  ];

  return (
    <article className="bg-black text-white">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <div className="container mx-auto px-6 pt-32 pb-20">
        <Breadcrumbs items={crumbs} />
        <h1 className="max-w-4xl text-4xl font-bold md:text-6xl">Case studies</h1>
        <p className="mt-6 max-w-3xl text-lg text-neutral-300">
          Websites, online stores and apps we have built or rebuilt for clients. Each story covers the problem, the work and what the client has now.
        </p>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((story, index) => (
            <li key={story.slug}>
              <Link href={`/case-studies/${story.slug}`} className="block h-full overflow-hidden rounded-2xl border border-white/10 transition-colors hover:border-white/40">
                <Image
                  src={story.screenshots[0].imageUrl}
                  alt=""
                  width={1280}
                  height={800}
                  priority={index === 0}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-6">
                  <p className="text-sm text-primary">
                    {story.client} <span className="text-neutral-300">({story.platform})</span>
                  </p>
                  <h2 className="mt-2 text-xl font-semibold">{story.title}</h2>
                  <p className="mt-3 text-neutral-400">{story.card}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {stories.length ? <h2 className="mt-20 text-3xl font-bold">Confidential projects and other work</h2> : null}
        {stories.some(isAnonymised) ? (
          <p className="mt-4 max-w-3xl text-neutral-300">
            We change client names where the work is confidential. Those stories are marked, and the work described is real.
          </p>
        ) : null}
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {stories.map((story) => (
            <li key={story.id}>
              <Link href={`/case-studies/${story.slug}`} className="block h-full rounded-2xl border border-white/10 p-6 hover:border-white/30">
                <p className="text-sm text-primary">
                  {story.client}
                  {isAnonymised(story) ? <span className="text-neutral-300"> (name changed)</span> : null}
                </p>
                <h3 className="mt-2 text-2xl font-semibold">{story.title}</h3>
                {story.challenge ? <p className="mt-3 line-clamp-3 text-neutral-400">{story.challenge}</p> : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
