import WebPackages from "@/components/packages/WebPackages";
import Sections from "@/components/content/Sections";
import JsonLd from "@/components/seo/JsonLd";
import { webPackageFaqs } from "@/data/faqs";
import { packageGuides } from "@/data/package-guides";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceId, serviceSchema, webPageSchema } from "@/lib/schema";

const path = "/web-packages";
const name = "Web Design Packages";
const title = "Web Design Packages & Pricing | Agile Digital Edge";
const description =
  "Compare four web design packages with pages, hosting, setup fees, maintenance hours and support. See what is included, what is not and which plan fits.";

export const metadata = buildMetadata({ title, description, path });

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: title, description, path, about: { "@id": serviceId(path) } }),
          serviceSchema({ name, description, path }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name, path },
          ]),
          faqSchema(webPackageFaqs),
        ]}
      />
      <WebPackages>
        <Sections sections={packageGuides.web} />
      </WebPackages>
    </>
  );
}
