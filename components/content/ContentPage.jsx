import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FaqAccordion from "../FaqAccordion";
import Breadcrumbs from "../seo/Breadcrumbs";
import JsonLd from "../seo/JsonLd";
import DotArt from "../graphics/DotArt";
import AskPanel from "../graphics/AskPanel";
import HelpCard from "../graphics/HelpCard";
import ProjectScreen from "../graphics/ProjectScreen";
import { shapesFor } from "../graphics/shapes";
import RescueNote from "../rescue/RescueNote";
import RichText, { plainText } from "./RichText";
import Sections, { sectionId } from "./Sections";
import { caseStudiesFor } from "../../data/case-studies";
import { helpCardFor } from "../../data/help-cards";
import { serviceScreens } from "../../data/service-screens";
import { cardGrid } from "../../lib/card-grid";
import { articlesFor } from "../../data/blog-posts";
import { pageLinks } from "../../data/site-pages";
import { breadcrumbSchema, faqSchema, serviceId, serviceSchema, webPageSchema } from "../../lib/schema";

const primaryButton =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3 text-center font-bold text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const secondaryButton =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-7 py-3 text-center font-bold text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

const withGraphic = "lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_23rem]";
const withScreen = "lg:grid-cols-[minmax(0,1fr)_24rem] xl:grid-cols-[minmax(0,1fr)_30rem]";

// Shared by the service, market and AI Project Rescue pages. Rendered on the server, so all copy
// is in the first HTML response. `children` appear before the questions.
export default function ContentPage({ page, path, crumbs, children }) {
  const enquiry = page.enquiryHref || `/contact#service=${page.enquiry || page.slug}`;
  const ctaEvent = page.ctaEvent || "request_quote_click";
  const screen = serviceScreens[page.slug];
  const helpCard = helpCardFor(page.slug, page.group);
  const articles = articlesFor(page.articles);
  const related = pageLinks(page.related);
  const projects = caseStudiesFor(page.slug);
  const links = [...related, ...articles];
  const linkGrid = cardGrid(links.length);

  return (
    <article className="bg-black text-white">
      <JsonLd
        data={[
          webPageSchema({
            name: page.seoTitle,
            description: page.seoDescription,
            path,
            dateModified: page.updated,
            about: { "@id": serviceId(path) },
          }),
          serviceSchema({
            name: page.name,
            serviceType: page.serviceType,
            description: page.seoDescription,
            path,
            areaServed: page.areaServed,
          }),
          breadcrumbSchema(crumbs),
          faqSchema(page.faqs.map((faq) => ({ ...faq, answer: plainText(faq.answer) }))),
        ]}
      />

      <header className="relative overflow-hidden border-b border-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" />
        <div className="container relative mx-auto px-6 pb-16 pt-32 md:pb-20 md:pt-36">
          <Breadcrumbs items={crumbs} />
          <div className={`grid items-center gap-12 ${screen ? withScreen : withGraphic}`}>
            <div>
              <p className="font-semibold text-primary">{page.eyebrow}</p>
              <h1 className="mt-4 max-w-4xl text-balance text-4xl font-bold leading-[1.1] md:text-6xl">{page.h1}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-neutral-200 md:text-xl">
                <RichText text={page.intro} />
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link href={enquiry} data-cta={ctaEvent} data-cta-location="hero" data-cta-service={page.name} className={primaryButton}>
                  {page.cta}
                </Link>
                <Link href={page.secondary[1]} data-cta={page.ctaEvent || "service_cta_click"} data-cta-location="hero" data-cta-service={page.name} className={secondaryButton}>
                  {page.secondary[0]}
                </Link>
              </div>
            </div>
            {screen ? (
              <ProjectScreen {...screen} className="mx-4 hidden lg:block" />
            ) : (
              <DotArt shapes={shapesFor(page)} className="hidden aspect-square w-full lg:block" />
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6">
        <section className="grid gap-10 py-14 md:py-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div>
            <h2 className="max-w-3xl text-2xl font-bold md:text-3xl">{page.answer[0]}</h2>
            <p className="mt-4 max-w-3xl border-l-4 border-primary pl-6 text-lg leading-relaxed text-neutral-200">
              <RichText text={page.answer[1]} />
            </p>
          </div>
          <nav aria-label="On this page" className="hidden border-l border-white/15 pl-7 lg:block">
            <p className="font-semibold text-white">On this page</p>
            <ul className="mt-3 space-y-2">
              {page.sections.map((section) => (
                <li key={section.h}>
                  <a href={`#${sectionId(section)}`} className="leading-snug text-neutral-300 underline-offset-4 hover:text-white hover:underline">
                    {section.h}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <Sections sections={page.sections} ask={{ href: enquiry, location: "sections" }} />
        <RescueNote slug={page.slug} />
        {children}

        {projects.length ? (
          <section className="border-t border-white/10 py-14 md:py-16">
            <h2 className="text-3xl font-bold md:text-4xl">Client projects</h2>
            <ul className={`mt-8 grid gap-4 ${cardGrid(projects.length < 3 ? projects.length + 1 : 3).list}`}>
              {projects.map((story) => (
                <li key={story.slug}>
                  <Link href={`/case-studies/${story.slug}`} className="block h-full rounded-2xl border border-white/10 p-5 transition-colors hover:border-white/40">
                    <p className="text-sm text-primary">{story.client}</p>
                    <h3 className="mt-1 text-lg font-semibold">{story.title}</h3>
                    <p className="mt-2 leading-relaxed text-neutral-400">{story.card}</p>
                  </Link>
                </li>
              ))}
              {projects.length < 3 ? (
                <li>
                  <Link href="/case-studies" className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-white/25 p-5 transition-colors hover:border-white/60">
                    <h3 className="text-lg font-semibold">See all our case studies</h3>
                    <p className="mt-2 leading-relaxed text-neutral-400">Websites, stores and apps we have built or rebuilt for clients.</p>
                  </Link>
                </li>
              ) : null}
            </ul>
          </section>
        ) : null}

        <section className="grid gap-10 border-t border-white/10 py-14 md:py-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">Questions clients ask</h2>
            {helpCard ? (
              <HelpCard {...helpCard} href={enquiry} location="faq" className="mt-8" />
            ) : (
              <AskPanel href={enquiry} location="faq" className="mt-10" />
            )}
          </div>
          <FaqAccordion faqs={page.faqs.map((faq) => ({ ...faq, answer: plainText(faq.answer) }))} defaultOpen={0} />
        </section>

        <section className="border-t border-white/10 py-14 md:py-16">
          <h2 className="text-3xl font-bold md:text-4xl">Related services{articles.length ? " and guides" : ""}</h2>
          <ul className={`mt-8 grid gap-4 ${linkGrid.list}`}>
            {links.map((item) => (
              <li key={item.href} className={linkGrid.item}>
                <Link href={item.href} className="block h-full rounded-2xl border border-white/10 p-5 transition-colors hover:border-white/40">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-neutral-400">{item.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="border-t border-white/10 bg-neutral-900">
        <div className="container mx-auto flex flex-col gap-8 px-6 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="max-w-2xl text-balance text-3xl font-bold leading-tight md:text-4xl">{page.closing[0]}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-300">{page.closing[1]}</p>
          </div>
          <Link href={enquiry} data-cta={ctaEvent} data-cta-location="footer_cta" data-cta-service={page.name} className={`${primaryButton} shrink-0 gap-2`}>
            {page.cta} <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </article>
  );
}
