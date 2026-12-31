import LegalPage from "../../../components/LegalPage";
import { privacyPolicy } from "../../../data/privacy-policy";
import { buildMetadata } from "../../../lib/seo";

export const metadata = buildMetadata({
  title: "Agile Digital Edge Privacy Policy",
  description:
    "Read how Agile Digital Edge collects, uses, shares and protects personal information from website visitors and enquiry forms, and how to contact us.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title={privacyPolicy.title}
      effectiveDate={"Jan 2026"}
      sections={privacyPolicy.sections}
    />
  );
}
