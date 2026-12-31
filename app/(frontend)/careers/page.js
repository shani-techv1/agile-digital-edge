import FaqAccordion from "@/components/FaqAccordion";
import ShortForm from "@/components/forms/ShortForm";
import AskPanel from "@/components/graphics/AskPanel";
import DotArt from "@/components/graphics/DotArt";
import { primaryButton, secondaryButton } from "@/components/rescue/fields";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { CAREER_AREAS, CAREER_LEVELS, careerFaqs, openJobs } from "@/data/careers";
import { company } from "@/data/company";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const path = "/careers";
const title = "Careers | Work With Agile Digital Edge";
const description =
  "Careers at Agile Digital Edge: development, design, SEO, social media and AI. See open jobs or send your profile for future roles with our team in Noida.";
export const metadata = buildMetadata({ title, description, path });

const crumbs = [{ name: "Home", path: "/" }, { name: "Careers", path }];
const heading = "max-w-3xl text-balance text-3xl font-bold leading-tight md:text-4xl";
const section = "border-t border-white/10 py-16 md:py-20";

const work = [
  ["Development", "Websites, online stores, mobile apps, APIs and AI features for clients in several countries."],
  ["Design", "App screens, websites, brand identities and landing pages that get built, not only presented."],
  ["Search and content", "Audits, technical fixes, writing and planning for businesses that want to be found."],
  ["Social and video", "Reels, posts, creator campaigns and paid ads."],
];

const values = [
  ["Ask before you guess", "A good question on the first day saves a week of the wrong work."],
  ["Say it early", "Tell the team when something is late or broken. Hidden problems grow."],
  ["Write clearly", "Clients and teammates are often in another time zone, so a clear message matters."],
  ["Finish properly", "Test it, check it on a phone and leave notes for the next person."],
];

const steps = [
  ["Send your profile", "Use the form below. A link to your work helps more than a long letter."],
  ["We read it", "If it fits a role we need to fill, we contact you."],
  ["We talk", "You learn about the work and the team, and we learn how you think."],
  ["Work example", "We look at something you made, or agree a short practical task."],
  ["Offer in writing", "Role, pay, hours and place are clear before you decide."],
];

const fields = [
  { name: "name", label: "Your name", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "area", label: "Which work interests you?", as: "select", options: CAREER_AREAS, required: true },
  { name: "level", label: "Your experience", as: "select", options: CAREER_LEVELS },
  { name: "phone", label: "Phone or WhatsApp", type: "tel", autoComplete: "tel" },
  { name: "place", label: "Where do you live?", placeholder: "City and country", autoComplete: "off" },
  { name: "website", label: "Link to your CV, portfolio or LinkedIn", hint: "Check that people with the link can open it.", type: "url", inputMode: "url", placeholder: "https://", required: true, wide: true },
  { name: "message", label: "Tell us about something you made", hint: "What was it, and which part did you do? Please don't send ID numbers or bank details.", as: "textarea", rows: 5, required: true, wide: true },
];

export default function CareersPage() {
  return (
    <article className="bg-black text-white">
      <JsonLd data={[webPageSchema({ name: title, description, path }), breadcrumbSchema(crumbs), faqSchema(careerFaqs)]} />

      <header className="relative overflow-hidden border-b border-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" />
        <div className="container relative mx-auto px-6 pb-16 pt-32 md:pb-20 md:pt-36">
          <Breadcrumbs items={crumbs} />
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <div>
              <h1 className="max-w-4xl text-balance text-4xl font-bold leading-[1.1] md:text-6xl">Do Work You Would Show a Friend</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-200 md:text-xl">
                We build websites, stores, apps and AI tools, and help people find them. Our team is based in {company.address.addressLocality}, India. If you like solving real problems for real businesses, we would like to hear from you.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href="#apply" className={primaryButton}>Send Your Profile</a>
                <a href="#jobs" className={secondaryButton}>See Open Jobs</a>
              </div>
            </div>
            <DotArt shapes={["code", "pen", "people"]} className="hidden aspect-square w-full lg:block" />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6">
        <section id="jobs" className="scroll-mt-28 py-16 md:py-20">
          <h2 className={heading}>Open jobs</h2>
          {openJobs.length ? (
            <ul className="mt-8 grid gap-5 md:grid-cols-2">
              {openJobs.map((job) => (
                <li key={job.title} className="flex flex-col rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8">
                  <h3 className="text-2xl font-semibold">{job.title}</h3>
                  <p className="mt-2 text-blue-300">{job.type}, {job.place}</p>
                  <p className="mt-4 leading-relaxed text-neutral-200">{job.about}</p>
                  <ul className="mb-6 mt-4 list-disc space-y-1 pl-5 text-neutral-300">{job.needs.map((need) => <li key={need}>{need}</li>)}</ul>
                  <a href="#apply" className={`${secondaryButton} mt-auto self-start`}>Apply</a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-8 flex flex-col gap-6 rounded-3xl border border-dashed border-white/30 p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-2xl font-semibold">There are no open jobs right now.</p>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed text-neutral-300">You can still send us your profile. When a suitable role opens, we look at the people who already wrote to us.</p>
              </div>
              <a href="#apply" className={`${secondaryButton} shrink-0`}>Send Your Profile</a>
            </div>
          )}
        </section>

        <section className={`${section} grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16`}>
          <div>
            <h2 className={heading}>What you could work on</h2>
            <DotArt shapes={["phone", "cart", "browser"]} className="mt-6 hidden aspect-square w-full max-w-72 lg:block" />
          </div>
          <dl className="divide-y divide-white/10 border-y border-white/10">
            {work.map(([name, text]) => (
              <div key={name} className="grid gap-2 py-6 md:grid-cols-[12rem_1fr] md:gap-8">
                <dt className="text-xl font-semibold">{name}</dt>
                <dd className="text-lg leading-relaxed text-neutral-300">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={section}>
          <h2 className={heading}>How we like to work</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {values.map(([name, text]) => (
              <li key={name} className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
                <h3 className="text-2xl font-semibold">{name}</h3>
                <p className="mt-3 text-lg leading-relaxed text-neutral-300">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={section}>
          <h2 className={heading}>What happens after you write to us</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-5 md:max-lg:[&>li:last-child]:col-span-2">
            {steps.map(([name, text], index) => (
              <li key={name} className="border-t-2 border-primary pt-5">
                <h3 className="text-xl font-semibold leading-snug">{index + 1}. {name}</h3>
                <p className="mt-3 leading-relaxed text-neutral-300">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="apply" className={`${section} grid scroll-mt-20 gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className={heading}>Send your profile</h2>
            <p className="mt-5 text-lg leading-relaxed text-neutral-300">It takes about three minutes. One good example of your work is better than a long list of skills.</p>
            <DotArt shapes={["pen", "list", "check"]} className="mt-8 hidden aspect-square w-full max-w-72 lg:block" />
          </div>
          <ShortForm
            id="career"
            action="/api/careers"
            formType="careers"
            fields={fields}
            agree="You may keep my details to consider me for this and future roles. I can ask you to delete them."
            button="Send My Profile"
            success={["Thank you, we have your profile", "We will contact you if it fits a role we need to fill. You can close this page."]}
          />
        </section>

        <section className={`${section} grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16`}>
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className={heading}>Questions applicants ask</h2>
            <AskPanel label="Email Us" href={`mailto:${company.email}`} location="careers_faq" className="mt-10" />
          </div>
          <FaqAccordion faqs={careerFaqs} defaultOpen={0} />
        </section>
      </div>
    </article>
  );
}
