import { notFound } from "next/navigation";
import { notFoundMetadata } from "../../../lib/seo";

export const metadata = notFoundMetadata;
export const dynamic = "force-dynamic";

// The site and the CMS admin have separate root layouts, so Next.js would show its
// plain 404 for unmatched URLs. This route shows the site's own 404 page instead.
export default function MissingPage() {
  notFound();
}
