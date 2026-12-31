import { notFound } from "next/navigation";
import ContentPage from "@/components/content/ContentPage";
import { servicePageBySlug, servicePages } from "@/data/service-pages";
import { buildMetadata, notFoundMetadata } from "@/lib/seo";

// Slugs outside data/service-pages return a real 404 status.
export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = servicePageBySlug[slug];
  if (!page) return notFoundMetadata;
  return buildMetadata({ title: page.seoTitle, description: page.seoDescription, path: `/services/${slug}` });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const page = servicePageBySlug[slug];
  if (!page) notFound();

  const path = `/services/${slug}`;
  return (
    <ContentPage
      page={page}
      path={path}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: page.name, path },
      ]}
    />
  );
}
