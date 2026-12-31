import ContentPage from "./ContentPage";
import { marketPageBySlug } from "../../data/market-pages";
import { buildMetadata } from "../../lib/seo";

export function marketMetadata(slug) {
  const page = marketPageBySlug[slug];
  return buildMetadata({ title: page.seoTitle, description: page.seoDescription, path: `/${slug}` });
}

export default function MarketPage({ slug }) {
  const page = marketPageBySlug[slug];
  return (
    <ContentPage
      page={page}
      path={`/${slug}`}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "White Label Development", path: "/white-label-software-developer" },
        { name: page.name, path: `/${slug}` },
      ]}
    />
  );
}
