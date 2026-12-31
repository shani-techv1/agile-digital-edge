import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import AskPanel from "@/components/graphics/AskPanel";
import { servicesFaqs } from "@/data/faqs";
import { serviceGroups } from "@/data/site-pages";
import ServiceFinder from "./ServiceFinder";

export default function ServicesOverview() {
  return (
    <div className="bg-black text-white">
      <ServiceFinder groups={serviceGroups} />

      <section className="border-t border-white/10">
        <div className="container mx-auto grid gap-10 px-6 py-16 md:py-20 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">Questions clients ask</h2>
            <AskPanel location="services_faq" className="mt-10" />
          </div>
          <FaqAccordion faqs={servicesFaqs} defaultOpen={0} />
        </div>
      </section>

      <section className="border-t border-white/10 bg-neutral-900">
        <div className="container mx-auto flex flex-col gap-8 px-6 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-balance text-3xl font-bold leading-tight md:text-4xl">Not sure which service you need?</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-300">
              Tell us what you want to achieve and what you have today. We will suggest a practical starting point.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-4 sm:flex-row">
            <Link href="/contact" data-cta="book_consultation_click" data-cta-location="page_end" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 font-bold text-black transition-colors hover:bg-neutral-200">
              Talk to Our Team <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <Link href="/free-ecommerce-audit" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-7 font-bold transition-colors hover:border-white">
              Get a Free Ecommerce Audit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
