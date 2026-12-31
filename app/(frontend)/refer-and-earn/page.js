import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import ShortForm from "@/components/forms/ShortForm";
import AskPanel from "@/components/graphics/AskPanel";
import DotArt from "@/components/graphics/DotArt";
import { primaryButton, secondaryButton } from "@/components/rescue/fields";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { referral, referralFaqs, referralRules } from "@/data/referral";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const path = "/refer-and-earn";
const { percent, example } = referral;
const money = (value) => `$${value.toLocaleString("en-US")}`;
const title = `Refer and Earn ${percent}% | Agile Digital Edge`;
const description = `Refer a business that needs a website, app, store or marketing. If it becomes our client, you earn ${percent}% of its first payment. See the rules.`;
export const metadata = buildMetadata({ title, description, path });

const crumbs = [{ name: "Home", path: "/" }, { name: "Refer and Earn", path }];
const heading = "max-w-3xl text-balance text-3xl font-bold leading-tight md:text-4xl";
const section = "border-t border-white/10 py-16 md:py-20";

const steps = [
  ["Ask them first", "Check that the business has a real need and is happy to hear from us."],
  ["Send the referral", "Fill in the short form. It takes about two minutes."],
  ["We do the rest", "We speak with them, understand the work and prepare a quote."],
  ["You get paid", `When their first payment reaches us, you earn ${percent}% of it.`],
];

const signs = [
  ["“Our website looks old”", "/services/website-redesign", "Website redesign"],
  ["“We want to sell online”", "/services/ecommerce-development", "Ecommerce development"],
  ["“We need an app”", "/services/mobile-app-development", "Mobile app development"],
  ["“Nobody finds us on Google”", "/services/seo", "SEO services"],
  ["“We never have time to post”", "/services/social-media-management", "Social media management"],
  ["“My AI-built app is stuck”", "/ai-project-rescue", "AI Project Rescue"],
];

const fields = [
  { name: "name", label: "Your name", required: true, autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Your phone or WhatsApp", type: "tel", autoComplete: "tel" },
  { name: "company", label: "Business you are referring", required: true, autoComplete: "off" },
  { name: "contactName", label: "Who should we speak to?", placeholder: "Their name", autoComplete: "off" },
  { name: "contactEmail", label: "Their email", type: "email", autoComplete: "off" },
  { name: "website", label: "Their website", type: "url", inputMode: "url", placeholder: "example.com", autoComplete: "off", wide: true },
  { name: "message", label: "What do they need?", hint: "One or two sentences are enough.", as: "textarea", rows: 4, required: true, wide: true },
];

export default function ReferAndEarnPage() {
  return (
    <article className="bg-black text-white">
      <JsonLd data={[webPageSchema({ name: title, description, path }), breadcrumbSchema(crumbs), faqSchema(referralFaqs)]} />

      <header className="relative overflow-hidden border-b border-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-secondary/20 blur-3xl" />
        <div className="container relative mx-auto px-6 pb-16 pt-32 md:pb-20 md:pt-36">
          <Breadcrumbs items={crumbs} />
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-16">
            <div>
              <h1 className="max-w-3xl text-balance text-4xl font-bold leading-[1.1] md:text-6xl">Refer a Business and Earn {percent}%</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-200 md:text-xl">
                Do you know someone who needs a website, an app, an online store or marketing? Introduce us. If they become a client, you earn {percent}% of their first payment.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href="#refer" className={primaryButton}>Refer a Business</a>
                <a href="#rules" className={secondaryButton}>Read the Rules</a>
              </div>
            </div>
            <div className="rounded-3xl border border-white/15 bg-neutral-950 p-7 sm:p-9">
              <p className="font-semibold text-neutral-300">Example</p>
              <dl className="mt-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                  <dt className="text-neutral-200">Their first payment to us</dt>
                  <dd className="text-2xl font-semibold">{money(example)}</dd>
                </div>
                <div className="pt-6">
                  <dt className="text-neutral-200">You earn {percent}%</dt>
                  <dd className="mt-1 text-6xl font-bold text-emerald-300 md:text-7xl">{money((example * percent) / 100)}</dd>
                </div>
              </dl>
              <p className="mt-5 text-sm leading-relaxed text-neutral-300">For illustration only. The amount depends on the real first payment, before tax and without costs such as ad spend.</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6">
        <section className="py-16 md:py-20">
          <h2 className={heading}>How it works</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([name, text], index) => (
              <li key={name} className={`border-t-2 pt-5 ${index === steps.length - 1 ? "border-secondary" : "border-primary"}`}>
                <h3 className="text-xl font-semibold leading-snug">{index + 1}. {name}</h3>
                <p className="mt-3 text-lg leading-relaxed text-neutral-300">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={section}>
          <h2 className={heading}>Have you heard someone say this?</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-neutral-300">These are the people we can help. Open the page to see what we do, or send it to them.</p>
          <ul className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {signs.map(([says, href, service]) => (
              <li key={href}>
                <Link href={href} className="group flex h-full flex-col rounded-2xl border border-white/15 p-6 transition-colors hover:border-primary hover:bg-primary/10">
                  <span className="text-xl font-semibold leading-snug">{says}</span>
                  <span className="mt-auto pt-5 font-medium text-blue-300 underline-offset-4 group-hover:underline">{service}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="refer" className={`${section} grid scroll-mt-20 gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className={heading}>Send a referral</h2>
            <p className="mt-5 text-lg leading-relaxed text-neutral-300">Please ask the person before you share their name or email. A warm introduction works much better than a surprise message.</p>
            <DotArt shapes={["chat", "people", "tag"]} className="mt-8 hidden aspect-square w-full max-w-72 lg:block" />
          </div>
          <ShortForm
            id="refer"
            action="/api/referral"
            formType="referral"
            fields={fields}
            agree="The business knows about this and is happy for you to contact them."
            button="Send Referral"
            success={["Thank you for the introduction", "We have your referral. We will check whether the business is new to us and contact you by email."]}
          />
        </section>

        <section id="rules" className={`${section} grid scroll-mt-20 gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className={heading}>The rules, in plain words</h2>
            <p className="mt-5 text-lg leading-relaxed text-neutral-300">
              Would you rather keep the client yourself? See our <Link href="/white-label-software-developer" className="font-semibold text-white underline decoration-primary underline-offset-4 hover:text-primary">white label partnership</Link>.
            </p>
            <DotArt shapes={["check", "list", "shield"]} className="mt-8 hidden aspect-square w-full max-w-72 lg:block" />
          </div>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {referralRules.map((rule) => <li key={rule} className="py-5 text-lg leading-relaxed text-neutral-200">{rule}</li>)}
          </ul>
        </section>

        <section className={`${section} grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className={heading}>Questions people ask</h2>
            <AskPanel location="referral_faq" className="mt-10" />
          </div>
          <FaqAccordion faqs={referralFaqs} defaultOpen={0} />
        </section>
      </div>
    </article>
  );
}
