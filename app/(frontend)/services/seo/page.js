import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import RescueNote from "@/components/rescue/RescueNote";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import HelpCard from "@/components/graphics/HelpCard";
import JsonLd from "@/components/seo/JsonLd";
import SearchResultExample from "@/components/services/SearchResultExample";
import SeoServiceExplorer from "@/components/services/SeoServiceExplorer";
import { company } from "@/data/company";
import { helpCardFor } from "@/data/help-cards";
import { aiSearch, seoAudiences, seoProcess, seoReasons, seoServiceFaqs, seoServices } from "@/data/seo-service";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

const path = "/services/seo";
const description =
  "SEO services covering technical, ecommerce, local, content and AI search. Get a practical plan built around your website, audience and competition.";
const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "SEO Services", path },
];

export const metadata = buildMetadata({
  title: "Technical, Ecommerce & AI SEO Services | Agile Digital Edge",
  description,
  path,
});

const display = "font-[family-name:var(--font-archivo)] font-normal text-balance";
const sectionTitle = `${display} text-3xl leading-tight md:text-[2.75rem]`;
const primaryButton =
  "inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-center font-bold text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const secondaryButton =
  "inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-4 text-center font-bold text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const container = "container mx-auto px-6";

export default function SeoServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema({ name: "SEO Services", description, path }),
          faqSchema(seoServiceFaqs),
        ]}
      />

      <div className="bg-black text-white">
        <header className={`${container} pb-20 pt-32 md:pb-28 md:pt-36`}>
          <Breadcrumbs items={crumbs} />
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <div>
              <h1 className={`${display} text-[2.1rem] leading-[1.1] sm:text-5xl xl:text-6xl`}>
                SEO Services That Grow <span className="text-primary">Organic Visibility</span> and Business
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-neutral-200">
                Build a stronger online presence with SEO strategies designed around your business goals. Agile Digital
                Edge helps businesses improve search visibility, attract relevant visitors, strengthen website
                performance and turn organic traffic into meaningful enquiries.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link href="/contact" className={primaryButton}>Request an SEO Consultation</Link>
                <a href="#seo-services" className={secondaryButton}>Explore Our Services</a>
              </div>
              <p className="mt-9 max-w-2xl leading-relaxed text-neutral-400">
                From technical SEO and ecommerce optimization to content strategy and AI search visibility, we create
                practical SEO plans based on your website, audience and competition.
              </p>
            </div>
            <SearchResultExample />
          </div>
        </header>

        <section id="seo-services" className={`${container} scroll-mt-24 py-16 md:py-20`}>
          <h2 className={`${sectionTitle} max-w-3xl`}>SEO Services Designed Around Your Business</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-300">
            Every website has different search challenges. We combine research, technical improvements and useful content
            to build an SEO strategy that fits your business.
          </p>
          <SeoServiceExplorer services={[...seoServices, aiSearch]} />
          <p className="mt-8 text-lg text-neutral-300">
            Looking for monthly plans?{" "}
            <Link href="/seo-packages" className="font-bold text-white underline decoration-primary decoration-2 underline-offset-4 hover:text-primary">
              Compare our SEO packages
            </Link>
          </p>
        </section>

        <section className={`${container} py-16 md:py-20`}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className={sectionTitle}>Our SEO Process</h2>
            <p className="max-w-md text-lg leading-relaxed text-neutral-300">
              A clear process helps us identify priorities, implement improvements and measure progress.
            </p>
          </div>
          <ol className="mt-12 grid md:grid-cols-2 md:gap-y-12 lg:grid-cols-3 xl:grid-cols-6">
            {seoProcess.map((step, index) => (
              <li
                key={step.title}
                className="relative ml-4 border-l-2 border-primary/50 pb-9 pl-8 last:pb-0 md:ml-0 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pr-6 md:pt-9"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.05rem] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-black md:-top-[1.05rem] md:left-0"
                >
                  {index + 1}
                </span>
                <h3 className="text-lg font-bold leading-snug">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-neutral-300">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <div className={`${container} py-16 md:py-20`}>
            <h2 className={`${sectionTitle} max-w-3xl`}>Why Choose Agile Digital Edge for SEO?</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-300">
              SEO should support real business goals, not just generate traffic.
            </p>
            <ul className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-5">
              {seoReasons.map((reason) => (
                <li key={reason.title} className="border-t-2 border-primary pt-4">
                  <h3 className="text-lg font-bold leading-snug">{reason.title}</h3>
                  <p className="mt-2 leading-relaxed text-neutral-300">{reason.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${container} py-16 md:py-20`}>
          <h2 className={sectionTitle}>SEO for Different Business Needs</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-300">
            We tailor SEO strategies to the type of website and audience you want to reach.
          </p>
          <ul className="mt-10 divide-y divide-white/15 border-y border-white/15">
            {seoAudiences.map((audience) => (
              <li key={audience.title} className="grid gap-x-8 gap-y-2 py-6 lg:grid-cols-[2fr_4fr_2fr] lg:items-baseline">
                <h3 className="text-xl font-bold">{audience.title}</h3>
                <p className="text-lg leading-relaxed text-neutral-300">{audience.text}</p>
                {audience.link ? (
                  <Link href={audience.link.href} className="inline-flex items-center gap-2 font-bold text-primary hover:text-white lg:justify-self-end">
                    {audience.link.label} <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <RescueNote slug="seo" />
        <section className={`${container} grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className={sectionTitle}>Frequently Asked Questions About SEO</h2>
            <p className="mt-5 text-lg leading-relaxed text-neutral-300">
              Have a different question?{" "}
              <a href={`mailto:${company.email}`} className="font-bold text-white underline decoration-primary decoration-2 underline-offset-4 hover:text-primary">
                Email our team
              </a>
            </p>
            <HelpCard {...helpCardFor("seo", "Digital marketing")} href="/contact#service=seo" location="seo_faq" className="mt-8" />
          </div>
          <FaqAccordion faqs={seoServiceFaqs} defaultOpen={0} />
        </section>

        <section className="mt-8 border-t border-white/15 bg-neutral-900">
          <div className={`${container} grid gap-10 py-20 md:py-24 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:gap-16`}>
            <div>
              <h2 className={sectionTitle}>Let&apos;s Build a Stronger Organic Search Presence</h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-300">
                Ready to improve your website&apos;s search visibility? Let&apos;s understand your goals, review your
                website and identify practical SEO opportunities.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <Link href="/contact" className={primaryButton}>Talk to Our Team</Link>
              <Link href="/contact" className={secondaryButton}>Request an SEO Consultation</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
