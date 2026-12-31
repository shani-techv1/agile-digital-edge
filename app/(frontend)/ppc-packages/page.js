import PpcPackages from "@/components/packages/PpcPackages";
import Sections from "@/components/content/Sections";
import JsonLd from "@/components/seo/JsonLd";
import { ppcPackageFaqs } from "@/data/faqs";
import { packageGuides } from "@/data/package-guides";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceId, serviceSchema, webPageSchema } from "@/lib/schema";

const path = "/ppc-packages";
const name = "PPC Packages";
const title = "PPC Management Packages from $349/Month | Agile Digital Edge";
const description =
  "Compare four PPC packages from $349 per month, with setup fees, recommended ad budgets, networks, reporting and a worked cost example. Ad spend is separate.";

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
          faqSchema(ppcPackageFaqs),
        ]}
      />
      <PpcPackages>
        <Sections sections={packageGuides.ppc} />
      </PpcPackages>
    </>
  );
}
