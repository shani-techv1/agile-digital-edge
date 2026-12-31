import SmoPackages from "@/components/packages/SmoPackages";
import Sections from "@/components/content/Sections";
import JsonLd from "@/components/seo/JsonLd";
import { smoPackageFaqs } from "@/data/faqs";
import { packageGuides } from "@/data/package-guides";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceId, serviceSchema, webPageSchema } from "@/lib/schema";

const path = "/smo-packages";
const name = "SMO Packages";
const title = "SMO Packages & Pricing from $150/Month | Agile Digital Edge";
const description =
  "Compare three SMO packages at $150, $250 and $350 per month. See posts, channels, paid promotion, reporting, exclusions and which plan suits you.";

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
          faqSchema(smoPackageFaqs),
        ]}
      />
      <SmoPackages>
        <Sections sections={packageGuides.smo} />
      </SmoPackages>
    </>
  );
}
