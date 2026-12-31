import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AskPanel from "@/components/graphics/AskPanel";
import DotArt from "@/components/graphics/DotArt";
import FaqAccordion from "@/components/FaqAccordion";
import PageEvent from "@/components/analytics/PageEvent";
import ExampleRotator from "@/components/rescue/ExampleRotator";
import RescueForm from "@/components/rescue/RescueForm";
import { primaryButton, secondaryButton } from "@/components/rescue/fields";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { articlesFor } from "@/data/blog-posts";
import { examples, helpAreas, hub, hubFaqs, quickStarts, restart, situations, steps, toolGroups, waysToWork } from "@/data/rescue/hub";
import { rescueLinks } from "@/data/site-pages";
import { CALL_PATH, callLabel } from "@/lib/rescue/booking";
import { uploadsEnabled } from "@/lib/rescue/screenshots";
import { breadcrumbSchema, faqSchema, serviceId, serviceSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const { path } = hub;
export const metadata = buildMetadata({ title: hub.seoTitle, description: hub.seoDescription, path });

const crumbs = [
  { name: "Home", path: "/" },
  { name: hub.name, path },
];
const track = (location) => ({ "data-cta": "project_rescue_cta_click", "data-cta-location": location });
const heading = "max-w-3xl text-balance text-3xl font-bold leading-tight md:text-4xl";
const section = "border-t border-white/10 py-16 md:py-20";

export default function AiProjectRescuePage() {
  const guides = articlesFor(["built-app-with-ai-what-next", "ai-mvp-to-production-ready-product", "common-problems-ai-generated-websites-apps"]);

  return (
    <article className="bg-black text-white">
      <PageEvent name="project_rescue_page_view" />
      <JsonLd
        data={[
          webPageSchema({ name: hub.seoTitle, description: hub.seoDescription, path, dateModified: hub.updated, about: { "@id": serviceId(path) } }),
          serviceSchema({ name: hub.name, serviceType: "Repair and completion of AI-built software projects", description: hub.seoDescription, path }),
          breadcrumbSchema(crumbs),
          faqSchema(hubFaqs),
        ]}
      />

      <header className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 h-[30rem] w-[30rem] rounded-full bg-primary/15 blur-3xl" />
        <div className="container relative mx-auto px-6 pb-14 pt-32 md:pt-36">
          <Breadcrumbs items={crumbs} />
          <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
            <div>
              <p className="font-semibold text-primary">{hub.eyebrow}</p>
              <h1 className="mt-4 text-balance text-4xl font-bold leading-[1.08] md:text-6xl">{hub.h1}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-200">{hub.intro}</p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link href="#explain" {...track("hero")} className={primaryButton}>Explain Your Problem</Link>
                <Link href={CALL_PATH} {...track("hero_call")} className={secondaryButton}>{callLabel}</Link>
              </div>
              <p className="mt-5 text-neutral-300">{hub.microcopy}</p>
            </div>

            <div className="rounded-3xl border border-white/15 bg-neutral-950 p-6 sm:p-8">
              <ExampleRotator examples={examples} />
              <p className="mt-8 border-t border-white/10 pt-6 font-semibold">What did you start building?</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {quickStarts.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} {...track("hero_quick_start")} className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 font-medium transition-colors hover:border-primary hover:bg-primary/15">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Journey />
        </div>
      </header>

      <div className="container mx-auto px-6">
        <section className={section}>
          <h2 className={heading}>Sound Familiar?</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-neutral-300">
            Choose the closest one. We will fill in the first answers for you.
          </p>
          <ul className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {situations.map(({ says, reply, href }) => (
              <li key={says} className="xl:last:col-start-2 md:max-xl:last:col-span-2">
                <Link href={href} {...track("sound_familiar")} className="group flex h-full flex-col rounded-2xl border border-white/15 p-6 transition-colors hover:border-primary hover:bg-primary/10">
                  <h3 className="text-xl font-semibold leading-snug">“{says}”</h3>
                  <p className="mt-3 leading-relaxed text-neutral-300">{reply}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-blue-300 group-hover:text-white">
                    Get help with this <ArrowRight aria-hidden="true" size={17} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="explain" className={`${section} scroll-mt-20`}>
          <h2 className={heading}>Explain Your Problem</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-neutral-300">
            Six short steps. You see everything before it is sent. Would you rather talk?{" "}
            <Link href={CALL_PATH} {...track("form_intro")} className="font-medium text-white underline decoration-primary underline-offset-4 hover:text-primary">
              {callLabel}
            </Link>
            .
          </p>
          <div className="mt-9">
            <RescueForm uploads={uploadsEnabled()} />
          </div>
        </section>

        <section className={section}>
          <h2 className={heading}>What We Can Help You With</h2>
          <div className="mt-10 grid gap-12 lg:grid-cols-3 lg:gap-10">
            {helpAreas.map(([title, items], index) => (
              <div key={title}>
                <h3 className="text-xl font-semibold text-blue-300">{title}</h3>
                <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
                  {items.map(([name, text, href]) => (
                    <li key={name} className="py-4">
                      <Link href={href} className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:text-primary">{name}</Link>
                      <p className="mt-1 leading-relaxed text-neutral-300">{text}</p>
                    </li>
                  ))}
                </ul>
                {index === helpAreas.length - 1 ? (
                  <AskPanel title="Can't see your problem here?" label="Explain Your Problem" href="#explain" location="help_areas" shapes={["spark", "chat", "wrench"]} className="mx-auto mt-10 max-w-72" />
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className={section}>
          <h2 className={heading}>Tools We Work With</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-neutral-300">
            You don&apos;t need to change tools to work with us. If yours is not listed, tell us about it and we can still assess the project.
          </p>
          <div className="mt-9 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <dl className="divide-y divide-white/10 border-y border-white/10">
              {toolGroups.map(([label, tools]) => (
                <div key={label} className="grid gap-2 py-5 md:grid-cols-[14rem_1fr] md:gap-8">
                  <dt className="font-semibold text-white">{label}</dt>
                  <dd className="leading-relaxed text-neutral-300">{tools}</dd>
                </div>
              ))}
            </dl>
            <DotArt shapes={["code", "bot", "flow"]} className="hidden aspect-square w-full lg:block" />
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-neutral-400">
            Product names belong to their owners. We are an independent company, and listing a tool does not mean that we are its partner or that it endorses us.
          </p>
        </section>

        <section className={section}>
          <h2 className={heading}>How It Works</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {steps.map(([title, text], index) => (
              <li key={title} className={`border-t-2 pt-5 ${index === steps.length - 1 ? "border-secondary" : "border-primary"}`}>
                <p className="font-semibold text-neutral-300">Step {index + 1}</p>
                <h3 className="mt-2 text-xl font-semibold leading-snug">{title}</h3>
                <p className="mt-3 leading-relaxed text-neutral-300">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={`${section} grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16`}>
          <div>
            <h2 className={heading}>Do I Need to Start Again?</h2>
            <DotArt shapes={["code", "wrench", "check"]} className="mt-6 hidden h-56 w-56 lg:block" />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-neutral-200">
            {restart.map((text) => <p key={text}>{text}</p>)}
          </div>
        </section>

        <section className={section}>
          <h2 className={heading}>Ways to Work With Us</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-neutral-300">
            Every project starts in a different place, so we estimate after we understand yours. You approve the scope and price first.
          </p>
          <ul className="mt-9 grid gap-5 md:grid-cols-2">
            {waysToWork.map(({ title, text, get, cta }) => {
              const [label, href] = cta || [callLabel === "Schedule a Call" ? "Schedule a Consultation" : "Request a Consultation", CALL_PATH];
              return (
                <li key={title} className="flex flex-col rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8">
                  <h3 className="text-2xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-relaxed text-neutral-200">{text}</p>
                  <p className="mb-6 mt-3 leading-relaxed text-neutral-300">{get}</p>
                  <Link href={href} {...track("ways_to_work")} className={`${secondaryButton} mt-auto self-start`}>{label}</Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className={section}>
          <h2 className={heading}>Help for Your Tool or Problem</h2>
          <ul className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:[&>li:last-child:nth-child(3n+2)]:col-span-2">
            {[...rescueLinks, ...guides].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block h-full rounded-2xl border border-white/10 p-5 transition-colors hover:border-white/40">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-neutral-400">{item.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${section} grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className={heading}>Questions People Ask Before They Contact Us</h2>
            <AskPanel location="rescue_faq" label="Explain Your Problem" href="#explain" className="mt-10" />
          </div>
          <FaqAccordion faqs={hubFaqs} defaultOpen={0} />
        </section>
      </div>

      <section className="border-t border-white/10 bg-neutral-900">
        <div className="container mx-auto flex flex-col gap-8 px-6 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className={heading}>You&apos;ve Already Started. Let&apos;s Finish It Together.</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-300">
              Share your project, explain what&apos;s holding you back and speak with a specialist about the next step.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-4 sm:flex-row">
            <Link href="#explain" {...track("footer_cta")} className={primaryButton}>Explain Your Problem</Link>
            <Link href={CALL_PATH} {...track("footer_call")} className={secondaryButton}>{callLabel}</Link>
          </div>
        </div>
      </section>
    </article>
  );
}

// The solid line is the visitor's work so far. The dashed line is what we help with.
function Journey() {
  const stops = [
    ["Your idea", "done"],
    ["First version with AI", "done"],
    ["You are here", "now"],
    ["Repair and finish", "next"],
    ["Launch", "next"],
  ];
  return (
    <div className="mt-14">
      <p className="mb-6 text-xl font-semibold md:text-2xl">You started it. We help you finish it.</p>
      <ol className="flex flex-col md:flex-row">
        {stops.map(([label, state], index) => (
          <li key={label} className={`relative flex gap-4 pb-6 last:pb-0 md:block md:pb-0 ${index < stops.length - 1 ? "md:flex-1" : ""}`}>
            {index < stops.length - 1 ? (
              <span
                aria-hidden="true"
                className={`absolute bottom-0 left-[9px] top-5 border-l-2 md:bottom-auto md:left-5 md:right-0 md:top-[9px] md:border-l-0 md:border-t-2 ${state === "done" ? "border-primary" : "border-dashed border-white/40"}`}
              />
            ) : null}
            <span
              aria-hidden="true"
              className={`relative mt-0.5 block h-5 w-5 shrink-0 rounded-full border-2 md:mt-0 ${state === "done" ? "border-primary bg-primary" : state === "now" ? "border-white bg-white shadow-[0_0_0_6px_rgba(59,130,246,0.35)]" : "border-white/50 bg-black"}`}
            />
            <span className={`block md:mt-4 md:pr-4 ${state === "now" ? "font-bold text-white" : "text-neutral-300"}`}>{label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
