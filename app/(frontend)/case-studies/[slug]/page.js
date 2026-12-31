import { notFound } from "next/navigation";
import CaseStudyPage from "../../../../components/case-studies/CaseStudyPage";
import { findPublished, findPublishedBySlug } from "../../../../lib/content";
import { caseStudies, caseStudyBySlug } from "../../../../data/case-studies";
import { buildMetadata, metadataFromDoc, notFoundMetadata } from "../../../../lib/seo";

export const revalidate = 60;

export async function generateStaticParams() {
  const named = caseStudies.map(({ slug }) => ({ slug }));
  try {
    const result = await findPublished("caseStudies", null, 100);
    return [...named, ...result.docs.map((doc) => ({ slug: doc.slug })).filter(({ slug }) => !caseStudyBySlug[slug])];
  } catch {
    return named;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const named = caseStudyBySlug[slug];
  if (named) {
    return buildMetadata({
      title: named.seoTitle,
      description: named.seoDescription,
      path: `/case-studies/${slug}`,
    });
  }
  const story = await findPublishedBySlug("caseStudies", slug);
  if (!story) return notFoundMetadata;
  return metadataFromDoc(story, {
    path: `/case-studies/${story.slug}`,
    fallbackTitle: `${story.title} | ${story.client} | Agile Digital Edge`,
    fallbackDescription: story.challenge || story.solution || story.title,
  });
}

export default async function CaseStudyRoute({ params }) {
  const { slug } = await params;
  const story = caseStudyBySlug[slug] || (await findPublishedBySlug("caseStudies", slug));
  if (!story) notFound();
  return <CaseStudyPage story={story} />;
}
