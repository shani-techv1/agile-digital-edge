import Link from "next/link";
import EmptyHub from "../../components/seo/EmptyHub";
import { notFoundMetadata } from "../../lib/seo";

export const metadata = notFoundMetadata;

const links = [
  { href: "/services", title: "Services", description: "Ecommerce, Shopify apps, web, and mobile development." },
  { href: "/case-studies", title: "Case Studies", description: "Read about projects and how they were delivered." },
  { href: "/free-ecommerce-audit", title: "Free Ecommerce Audit", description: "Request a review of your online store." },
  { href: "/contact", title: "Contact", description: "Tell us what you were looking for, and we will help." },
];

export default function NotFound() {
  return (
    <article className="bg-black px-6 pb-24 pt-36 text-white">
      <div className="mx-auto max-w-4xl">
        <p className="font-semibold text-primary">Error 404</p>
        <h1 className="mt-3 text-4xl font-bold md:text-6xl">Page not found</h1>
        <p className="mt-6 text-lg text-neutral-300">
          This page does not exist or has moved. Check the address, or try one of the links below.
        </p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-black">
          Back to the homepage
        </Link>
        <EmptyHub links={links} />
      </div>
    </article>
  );
}
