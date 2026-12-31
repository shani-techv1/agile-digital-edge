import Link from "next/link";
import { ArrowRight } from "lucide-react";

const models = [
  ["Fixed-scope project", "A clear requirement with an end point", "You approve milestones", "/contact", "Discuss a project"],
  ["Dedicated developer or team", "Ongoing work with changing priorities", "You set the backlog", "/services/hire-dedicated-developers", "Hire developers"],
  ["White-label partnership", "Agencies serving their own clients", "You manage the client", "/white-label-software-developer", "Partner with us"],
  ["Maintenance and support", "Live websites, stores and applications", "You prioritize requests", "/services/website-maintenance", "See maintenance"],
];

const technologies = [
  ["Web", "Next.js, React, Node.js, TypeScript, .NET Core"],
  ["CMS", "WordPress, headless WordPress, Sanity, Contentful"],
  ["Ecommerce", "Shopify, Shopify Plus, WooCommerce, BigCommerce"],
  ["Mobile", "Flutter, React Native, Swift, Kotlin"],
  ["AI", "Chatbots, document processing, workflow automation"],
  ["Cloud and data", "AWS, Azure, Google Cloud, Docker, PostgreSQL"],
];

export default function EngagementModels() {
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white md:text-5xl">Ways to Work With Us</h2>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10" tabIndex={0} role="region" aria-label="Engagement models">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-white/10 text-white">
              <tr>
                {["Model", "Best for", "Your role", "Next step"].map((label) => (
                  <th key={label} scope="col" className="px-6 py-4 font-semibold">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {models.map(([name, fit, role, href, cta]) => (
                <tr key={name} className="border-t border-white/10 text-gray-300 transition-colors hover:bg-white/[0.04]">
                  <th scope="row" className="px-6 py-5 text-lg font-semibold text-white">{name}</th>
                  <td className="px-6 py-5">{fit}</td>
                  <td className="px-6 py-5">{role}</td>
                  <td className="w-64 px-6 py-4">
                    <Link
                      href={href}
                      className="group flex min-h-12 items-center justify-between gap-3 whitespace-nowrap rounded-full border border-primary/50 bg-primary/10 py-1.5 pl-5 pr-1.5 font-semibold text-white transition-colors hover:border-primary hover:bg-primary/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    >
                      {cta}
                      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-black transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">
                        <ArrowRight size={18} />
                      </span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-20 text-3xl font-bold text-white md:text-4xl">Technologies We Work With</h2>
        <dl className="mt-8 grid gap-x-10 border-t border-white/10 md:grid-cols-2">
          {technologies.map(([area, tools]) => (
            <div key={area} className="flex flex-col gap-1 border-b border-white/10 py-5 sm:flex-row sm:gap-6">
              <dt className="w-36 shrink-0 font-semibold text-white">{area}</dt>
              <dd className="text-gray-300">{tools}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
