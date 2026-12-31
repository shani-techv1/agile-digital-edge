import JsonLd from "@/components/seo/JsonLd";
import { whiteLabelFaqs } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";

const path = "/white-label-software-developer";
const name = "White Label Web and Software Development";
const title = "White Label Web & Software Development | Agile Digital Edge";
const description =
  "White label web and software development for agencies: websites, stores, Shopify apps and custom software delivered under your brand, with an NDA available.";

export const metadata = buildMetadata({
  title,
  description,
  path,
});

export default function Layout({ children }) {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: title, description, path }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name, path },
          ]),
          serviceSchema({ name, description, path }),
          faqSchema(whiteLabelFaqs),
        ]}
      />
      {children}
    </>
  );
}
