import JsonLd from "@/components/seo/JsonLd";
import ServicesOverview from "@/components/services/ServicesOverview";
import { servicesFaqs } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Software Development & Marketing Services | Agile Digital Edge",
  description:
    "Web, mobile, ecommerce, AI and CMS migration services for businesses, white-label development for agencies, plus SEO, design and cloud support.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          faqSchema(servicesFaqs),
        ]}
      />
      <ServicesOverview />
    </>
  );
}
