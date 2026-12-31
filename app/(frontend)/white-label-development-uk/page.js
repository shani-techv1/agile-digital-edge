import MarketPage, { marketMetadata } from "@/components/content/MarketPage";

const slug = "white-label-development-uk";

export const metadata = marketMetadata(slug);

export default function Page() {
  return <MarketPage slug={slug} />;
}
