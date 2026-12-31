import SeoPackages from "@/components/packages/SeoPackages";
import Sections from "@/components/content/Sections";
import JsonLd from "@/components/seo/JsonLd";
import { seoPackageFaqs } from "@/data/faqs";
import { packageGuides } from "@/data/package-guides";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceId, serviceSchema, webPageSchema } from "@/lib/schema";

const path = "/seo-packages";
const name = "SEO Packages";
const title = "Monthly SEO Packages from $349/Month | Agile Digital Edge";
const description =
  "Compare four monthly SEO packages from $349 (£269): keywords, content, off-page work, AI search, reports, exclusions and what to expect each month.";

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
          faqSchema(seoPackageFaqs),
        ]}
      />
      <SeoPackages>
        <Sections sections={packageGuides.seo} />
      </SeoPackages>
    </>
  );
}
