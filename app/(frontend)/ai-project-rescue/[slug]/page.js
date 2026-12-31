import Link from "next/link";
import { notFound } from "next/navigation";
import PageEvent from "@/components/analytics/PageEvent";
import ContentPage from "@/components/content/ContentPage";
import RescueForm from "@/components/rescue/RescueForm";
import { hub } from "@/data/rescue/hub";
import { rescuePageBySlug, rescuePages } from "@/data/rescue/pages";
import { CALL_PATH, callLabel } from "@/lib/rescue/booking";
import { uploadsEnabled } from "@/lib/rescue/screenshots";
import { buildMetadata, notFoundMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return rescuePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = rescuePageBySlug[slug];
  if (!page) return notFoundMetadata;
  return buildMetadata({ title: page.seoTitle, description: page.seoDescription, path: `${hub.path}/${slug}` });
}

export default async function RescueTopicPage({ params }) {
  const { slug } = await params;
  const page = rescuePageBySlug[slug];
  if (!page) notFound();

  const path = `${hub.path}/${slug}`;
  const { project = "", tool, problem } = page.start;
  return (
    <ContentPage
      page={{ ...page, secondary: [callLabel, CALL_PATH], ctaEvent: "project_rescue_cta_click", serviceType: page.name }}
      path={path}
      crumbs={[
        { name: "Home", path: "/" },
        { name: hub.name, path: hub.path },
        { name: page.name, path },
      ]}
    >
      <PageEvent name="project_rescue_page_view" />
      <section id="explain" className="scroll-mt-20 border-t border-white/10 py-14 md:py-16">
        <h2 className="max-w-3xl text-balance text-3xl font-bold leading-tight md:text-4xl">Tell us what&apos;s happening</h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-neutral-300">
          No technical knowledge required. We have chosen the likely answers for this page, and you can change them. Would you rather talk?{" "}
          <Link href={CALL_PATH} data-cta="project_rescue_cta_click" data-cta-location="form_intro" className="font-medium text-white underline decoration-primary underline-offset-4 hover:text-primary">
            {callLabel}
          </Link>
          .
        </p>
        <div className="mt-9">
          <RescueForm
            uploads={uploadsEnabled()}
            initial={{ projectType: project, tools: tool ? [tool] : [], problems: problem ? [problem] : [] }}
          />
        </div>
      </section>
    </ContentPage>
  );
}
