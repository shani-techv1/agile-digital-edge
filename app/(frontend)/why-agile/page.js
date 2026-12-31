import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  Clock3,
  Code2,
  Layers3,
  MessageSquareText,
  RefreshCw,
  Workflow,
} from "lucide-react";
import AskPanel from "@/components/graphics/AskPanel";
import FaqAccordion from "@/components/FaqAccordion";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { projects } from "@/data/projects";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { absoluteUrl, buildMetadata } from "@/lib/seo";

const path = "/why-agile";
const title = "Why Choose Agile Digital Edge? | Engineering Partner";
const description =
  "Discover why businesses choose Agile Digital Edge for web and ecommerce development, flexible engineering teams, clear communication and ongoing support.";
const socialImage = "/og/why-agile.png";

export const metadata = buildMetadata({
  title,
  description,
  path,
  image: absoluteUrl(socialImage),
  imageAlt: "Why choose Agile Digital Edge as your engineering partner?",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Why Agile", path },
];

const container = "container mx-auto px-6";
const sectionTitle = "max-w-3xl text-balance text-3xl font-semibold leading-tight md:text-5xl";
const bodyText = "leading-relaxed text-white/70";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300";

function TextLink({ href, children }) {
  return (
    <Link
      href={href}
      className={`font-medium text-white underline decoration-emerald-400 underline-offset-4 transition-colors hover:text-emerald-300 ${focusRing}`}
    >
      {children}
    </Link>
  );
}

const reasons = [
  {
    icon: Workflow,
    title: "Flexible Project Delivery",
    text: "If you know what you need, we agree the scope, milestones and acceptance criteria before work starts, so you can see what is being delivered and when. If priorities are still moving, we can work through an evolving backlog instead. When the scope changes, we discuss the effect on time and cost before going ahead.",
    detail: "Fixed scope or evolving roadmap",
  },
  {
    icon: Clock3,
    title: "Timezone-Aligned Collaboration",
    text: "We work with clients in Australia, the UK, Canada and the US. Shared working hours depend on your location and the team involved, so we agree meeting times, handovers and response expectations at the start. You know when you can reach us, and written updates cover the hours in between.",
    detail: "Shared hours agreed for each project",
  },
  {
    icon: Code2,
    title: "Web and Ecommerce Development Expertise",
    text: (
      <>
        We build and improve websites and stores on Shopify, WordPress, BigCommerce and WooCommerce. That covers new
        builds, custom features, integrations and platform migrations. See our{" "}
        <TextLink href="/services/ecommerce-development">ecommerce development services</TextLink> for store work, or{" "}
        <TextLink href="/services/web-development">web development</TextLink> for custom websites and applications.
      </>
    ),
    detail: "Shopify, WordPress, BigCommerce and WooCommerce",
  },
  {
    icon: MessageSquareText,
    title: "Direct Access to Developers",
    text: "You can speak to the developers working on your project. Technical questions get answered by someone who knows the code, and trade-offs are explained before a decision is made. One point of contact keeps priorities and progress updates in order.",
    detail: "Talk to the people doing the work",
  },
  {
    icon: Layers3,
    title: "Dedicated Development Teams",
    text: "When your own team is at capacity or missing a skill, we can add developers who work to your backlog and use your communication and project tools. You keep control of priorities, and we agree roles, team size and notice for changes up front.",
    detail: "Extra capacity for your existing team",
  },
  {
    icon: RefreshCw,
    title: "Ongoing Maintenance and Support",
    text: (
      <>
        After launch we can continue with updates, fixes, performance work and new features. Support hours and response
        times are set out in your agreement, so you know what is covered. Our{" "}
        <TextLink href="/web-packages">web packages</TextLink> already include a set number of maintenance hours each
        year.
      </>
    ),
    detail: "Cover defined in your agreement",
  },
];

// Every item below is listed on the linked service page or on the services overview.
const technologies = [
  {
    title: "Ecommerce platforms",
    text: "New stores, redesigns, migrations and custom features.",
    items: ["Shopify", "Shopify Plus", "BigCommerce", "WooCommerce"],
    link: { href: "/services/ecommerce-development", label: "Ecommerce development" },
  },
  {
    title: "Shopify apps",
    text: "Public and private apps that extend a store or automate work.",
    items: ["Shopify CLI", "Remix", "GraphQL", "Polaris"],
    link: { href: "/services/shopify-app", label: "Shopify app development" },
  },
  {
    title: "Websites and web apps",
    text: "Content websites, custom applications and API integrations.",
    items: ["Next.js", "React", "Node.js", "TypeScript", "WordPress"],
    link: { href: "/services/web-development", label: "Web development" },
  },
  {
    title: "Mobile apps",
    text: "Cross-platform and native apps for iOS and Android.",
    items: ["React Native", "Flutter", "Swift", "Kotlin"],
    link: { href: "/services/mobile-app-development", label: "Mobile app development" },
  },
  {
    title: "UI/UX design",
    text: "Research, wireframes, prototypes and interface design.",
    items: ["Figma", "Adobe XD", "Sketch", "Framer"],
    link: { href: "/services/ui-ux-design", label: "UI/UX design" },
  },
  {
    title: "Cloud and DevOps",
    text: "Hosting, migration and automated deployment.",
    items: ["AWS", "Azure", "Google Cloud", "Docker"],
    link: { href: "/services/cloud-solutions", label: "Cloud solutions" },
  },
];

const processSteps = [
  {
    title: "Discovery and Requirements",
    text: "We learn about your goals, users, current systems and constraints, then write down what the project needs to do.",
  },
  {
    title: "Planning and Strategy",
    text: "We agree the scope, priorities, technology, milestones and how we will communicate.",
  },
  {
    title: "UI/UX Design",
    text: "Wireframes and designs let you review the layout and user journey before development starts.",
  },
  {
    title: "Development and Integration",
    text: "We build in reviewable stages and connect the payment, inventory or other systems you rely on.",
  },
  {
    title: "Testing and Quality Assurance",
    text: "We check functionality, responsive layouts, performance and key user journeys, then fix what we find.",
  },
  {
    title: "Launch and Ongoing Support",
    text: "We plan the release with you, check the live site and continue with support if you need it.",
  },
];

const audiences = [
  {
    title: "Ecommerce brands and retailers",
    text: "Businesses launching a store, moving platform or improving the one they have.",
  },
  {
    title: "Digital agencies",
    text: (
      <>
        Agencies that need a delivery team behind their own brand, through{" "}
        <TextLink href="/white-label-software-developer">white label development</TextLink>.
      </>
    ),
  },
  {
    title: "Startups and software companies",
    text: "Teams building a first version, a dashboard or the next stage of an existing product.",
  },
  {
    title: "In-house teams",
    text: "Companies with their own developers that need more capacity or a specific skill.",
  },
];

const faqs = [
  {
    question: "Why should I choose Agile Digital Edge for web development?",
    answer:
      "You get a team that can handle design, development, testing and support, with direct access to the developers doing the work. Scope, milestones and communication are agreed before we start. We suit businesses that want a long-term technology partner as well as those with one defined project.",
  },
  {
    question: "Does Agile Digital Edge provide dedicated development teams?",
    answer:
      "Yes. We can provide dedicated developers who work to your backlog and join your existing communication and project tools. Team size, roles, shared hours and notice for changes are agreed at the start.",
  },
  {
    question: "Which ecommerce platforms does Agile Digital Edge support?",
    answer:
      "We work with Shopify, Shopify Plus, BigCommerce and WooCommerce, which runs on WordPress. We also build headless storefronts with React and Next.js when a standard theme is not enough.",
  },
  {
    question: "Can Agile Digital Edge work with international businesses?",
    answer:
      "Yes. We work with clients in Australia, the UK, Canada and the US. The amount of working-hour overlap depends on your location and team, so we confirm it before the project begins.",
  },
  {
    question: "Does Agile Digital Edge provide ongoing website maintenance?",
    answer:
      "Yes. Maintenance can cover updates, fixes, performance work and new features. Every web package includes annual maintenance hours, and separate support can be arranged for other projects. Support hours and response times depend on the agreement.",
  },
  {
    question: "Can I hire Agile Digital Edge for a specific development project?",
    answer:
      "Yes. We take on defined projects such as a new website, a store migration, a Shopify app or a single integration. Send us your requirements and we will confirm the scope, milestones and cost before work starts.",
  },
];

export default function WhyAgilePage() {
  return (
    <div className="min-h-screen bg-[#080b0a] pt-32 text-white md:pt-40">
      <JsonLd
        data={[webPageSchema({ name: title, description, path, image: socialImage }), breadcrumbSchema(breadcrumbs)]}
      />

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(16,185,129,0.10),transparent_42%),linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:auto,48px_48px,48px_48px]" />
        <div className={`${container} relative pb-20 pt-4 md:pb-28`}>
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid gap-12 lg:grid-cols-[1fr_280px] lg:items-end">
            <div className="max-w-4xl">
              <h1 className="text-balance text-4xl font-semibold leading-[1.1] sm:text-5xl md:text-6xl">
                Why Choose Agile Digital Edge as Your Engineering Partner?
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
                Work directly with developers who can plan, build and support your website, online store or software.
                Hire us for one project, or add a dedicated team to your own.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className={`inline-flex min-h-12 items-center gap-3 bg-emerald-400 px-5 font-semibold text-[#07110d] transition-colors hover:bg-emerald-300 ${focusRing}`}
                >
                  Talk through your needs <ArrowRight aria-hidden="true" size={17} />
                </Link>
                <a
                  href="#how-we-work"
                  className={`inline-flex min-h-12 items-center gap-2 border border-white/20 px-5 font-medium text-white/80 transition-colors hover:border-white/50 hover:text-white ${focusRing}`}
                >
                  See how we work <ArrowDownRight aria-hidden="true" size={17} />
                </a>
              </div>
            </div>
            <dl className="grid gap-5 border-l border-emerald-300/40 pl-6 sm:grid-cols-3 lg:grid-cols-1">
              {[
                ["Engagement", "Project or dedicated team"],
                ["Client regions", "Australia, UK, Canada and US"],
                ["After launch", "Maintenance and support available"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-white/60">{label}</dt>
                  <dd className="mt-1 text-lg font-semibold leading-snug">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className={`${container} grid gap-8 py-20 md:py-28 lg:grid-cols-2 lg:gap-16`}>
        <h2 className={sectionTitle}>A Technology Partner Focused on Your Business Goals</h2>
        <div className={`space-y-5 text-lg ${bodyText}`}>
          <p>
            Agile Digital Edge is a software engineering partner for brands, agencies and growing businesses. We design,
            build and support websites, online stores, mobile apps and custom software.
          </p>
          <p>
            We start with the result you need: a store that is easier to manage, a slow website that needs fixing, or a
            product that has to reach its first users. That goal guides what we build first and which technology we
            recommend.
          </p>
          <p>
            You can use us for one part of the work or the whole project. Browse{" "}
            <TextLink href="/services">all our services</TextLink> to see what we cover.
          </p>
        </div>
      </section>

      <section className={`${container} pb-20 md:pb-28`}>
        <h2 className={sectionTitle}>6 Reasons to Choose Agile Digital Edge</h2>
        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {reasons.map(({ icon: Icon, title: reasonTitle, text, detail }) => (
            <article key={reasonTitle} className="grid gap-4 py-7 md:grid-cols-[1fr_220px] md:gap-10 md:py-9">
              <div className="flex gap-4">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-semibold md:text-2xl">{reasonTitle}</h3>
                  <p className={`mt-3 max-w-3xl ${bodyText}`}>{text}</p>
                </div>
              </div>
              <p className="pl-9 text-sm font-medium text-white/80 md:pl-0 md:pt-1.5">{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025]">
        <div className={`${container} py-20 md:py-28`}>
          <h2 className={sectionTitle}>Technology Expertise That Supports Your Goals</h2>
          <p className={`mt-5 max-w-2xl text-lg ${bodyText}`}>
            We recommend technology based on your budget, your team and how the product will be maintained.
          </p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {technologies.map((group) => (
              <li key={group.title} className="flex flex-col border border-white/10 bg-[#080b0a] p-6">
                <h3 className="text-xl font-semibold">{group.title}</h3>
                <p className={`mt-2 ${bodyText}`}>{group.text}</p>
                <ul className="mb-6 mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="border border-white/15 px-3 py-1 text-sm text-white/85">{item}</li>
                  ))}
                </ul>
                <Link
                  href={group.link.href}
                  className={`mt-auto inline-flex items-center gap-2 self-start font-semibold text-emerald-300 transition-colors hover:text-white ${focusRing}`}
                >
                  {group.link.label} <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how-we-work" className={`${container} scroll-mt-24 py-20 md:py-28`}>
        <h2 className={sectionTitle}>A Clear and Collaborative Development Process</h2>
        <p className={`mt-5 max-w-2xl text-lg ${bodyText}`}>
          Each stage ends with something you can review, so questions come up early. Smaller projects may combine stages.
        </p>
        <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <li key={step.title} className="flex gap-3 border-t border-emerald-300/40 pt-5">
              <span aria-hidden="true" className="text-xl font-semibold text-emerald-300">{index + 1}</span>
              <div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className={`mt-3 ${bodyText}`}>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025]">
        <div className={`${container} py-20 md:py-28`}>
          <h2 className={sectionTitle}>Work That Demonstrates Our Capabilities</h2>
          <p className={`mt-5 max-w-2xl text-lg ${bodyText}`}>
            These are websites we have delivered. You can also explore{" "}
            <TextLink href="/work">our work by industry</TextLink> or read{" "}
            <TextLink href="/case-studies">our case studies</TextLink>.
          </p>
          <ul className="mt-12 grid gap-10 md:grid-cols-2">
            {projects.map((project) => (
              <li key={project.title}>
                <div className="relative aspect-[16/10] overflow-hidden border border-white/10">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <h3 className="mt-5 text-2xl font-semibold">{project.title}</h3>
                <p className="mt-1 text-emerald-300">{project.category}</p>
                <p className={`mt-3 ${bodyText}`}>{project.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${container} py-20 md:py-28`}>
        <h2 className={sectionTitle}>Who We Work With</h2>
        <dl className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {audiences.map((audience) => (
            <div key={audience.title}>
              <dt className="text-xl font-semibold">{audience.title}</dt>
              <dd className={`mt-2 max-w-xl ${bodyText}`}>{audience.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${container} grid gap-10 pb-20 md:pb-28 lg:grid-cols-[2fr_3fr] lg:gap-16`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className={sectionTitle}>Frequently Asked Questions</h2>
          <AskPanel location="why_agile_faq" className="mt-10" />
        </div>
        <FaqAccordion faqs={faqs} tone="emerald" defaultOpen={0} />
      </section>

      <section className="border-t border-white/10 bg-white/[0.025]">
        <div className={`${container} flex flex-col gap-8 py-20 md:flex-row md:items-center md:justify-between`}>
          <div>
            <h2 className="max-w-2xl text-balance text-3xl font-semibold leading-tight md:text-4xl">
              Let&apos;s Build Something That Moves Your Business Forward
            </h2>
            <p className={`mt-4 max-w-xl text-lg ${bodyText}`}>
              Tell us what you want to build or improve, and we will talk through the options with you.
            </p>
          </div>
          <Link
            href="/contact"
            className={`inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-white px-6 font-semibold text-[#07110d] transition-colors hover:bg-emerald-200 ${focusRing}`}
          >
            Contact the team <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
