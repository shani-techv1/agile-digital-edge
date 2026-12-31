import Link from "next/link";
import { Brain, Rocket, Target, Zap } from "lucide-react";
import AskPanel from "@/components/graphics/AskPanel";
import LazyGlobe from "@/components/home/LazyGlobe";
import JsonLd from "@/components/seo/JsonLd";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, organizationId, webPageSchema } from "@/lib/schema";

const path = "/about";
const title = "About Our Software Development Team | Agile Digital Edge";
const description =
  "Agile Digital Edge is a software development and digital marketing company. Learn how we plan, build, test and support work for businesses and agencies.";

export const metadata = buildMetadata({ title, description, path });

const facts = [
  ["Based in", "Noida, India"],
  ["Client regions", "US, Australia, UK and Canada"],
  ["Engagement", "Project or dedicated team"],
  ["After launch", "Maintenance available"],
];

const approach = [
  [Brain, "Start with the goal", "We agree what the project should achieve, who will use it and what is not working today. Priorities follow from that.", "text-purple-400 bg-purple-400/10 border-purple-400/20"],
  [Target, "Design for real use", "Interfaces are planned around the task a person came to do, then checked on phones as well as desktops.", "text-pink-400 bg-pink-400/10 border-pink-400/20"],
  [Zap, "Build with care", "We use established technology, review each other's work and keep the code understandable for the next developer.", "text-cyan-400 bg-cyan-400/10 border-cyan-400/20"],
  [Rocket, "Stay available", "After launch we can continue with maintenance, improvements and new features, or hand over to your own team.", "text-orange-400 bg-orange-400/10 border-orange-400/20"],
];

const practices = [
  ["Scope", "Every project starts with written requirements, milestones and exclusions, so both sides know what was agreed."],
  ["Communication", "You have a clear point of contact and direct access to the developers. We can use your chat and project tools."],
  ["Quality checks", "Before release we check functions, forms, responsive layouts, speed and the main user journeys, using your real content where possible."],
  ["Confidentiality", "We can sign an NDA before you share details. White-label work is not published without written permission."],
  ["Support", "Response times and hours are written into the support agreement, so you know what to expect."],
];

// Only the team's own location is named. The lines show client regions, which are not offices.
const NOIDA = [28.54, 77.39];
const globeMarkers = [{ lat: NOIDA[0], lng: NOIDA[1], label: "Noida" }];
const globeConnections = [
  [40.71, -74.01],
  [51.51, -0.13],
  [43.65, -79.38],
  [-33.87, 151.21],
].map((to) => ({ from: NOIDA, to }));

export default function AboutPage() {
  return (
    <div className="overflow-hidden pt-40">
      <JsonLd
        data={[
          webPageSchema({ type: "AboutPage", name: title, description, path, about: { "@id": organizationId } }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path },
          ]),
        ]}
      />
      <div className="container mx-auto grid items-center gap-12 px-6 pb-20 lg:grid-cols-[3fr_2fr] lg:gap-20">
        <div className="ade-rise">
          <h1 className="mb-6 text-4xl font-bold text-white md:text-6xl">
            We Are <span className="text-gradient">Agile Digital Edge</span>
          </h1>
          <p className="text-xl leading-relaxed text-gray-200">
            {company.legalName} is a software development and digital marketing company based in Noida, India. We build
            websites, online stores, mobile apps and AI-powered tools, and we help companies move away from systems that hold
            them back.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-gray-300">
            Some clients hire us directly. Others are digital agencies that bring us in as their{" "}
            <Link href="/white-label-software-developer" className="text-white underline decoration-primary underline-offset-4 hover:text-primary">
              white-label development team
            </Link>
            . In both cases the aim is the same: dependable work, plain communication and people you can speak to.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/contact" data-cta="book_consultation_click" data-cta-location="about" className="rounded-full bg-white px-7 py-3.5 font-bold text-black hover:bg-gray-200">
              Discuss Your Project
            </Link>
            <Link href="/work" className="rounded-full border border-white/30 px-7 py-3.5 font-bold text-white hover:border-white">
              Explore Our Work
            </Link>
          </div>
        </div>
        <dl className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/5 px-7">
          {facts.map(([label, value]) => (
            <div key={label} className="py-5">
              <dt className="text-gray-300">{label}</dt>
              <dd className="mt-1 text-xl font-bold text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="border-y border-white/5 bg-white/5 py-20">
        <div className="container mx-auto px-6">
          <h2 className="mb-12 text-3xl font-bold text-white md:text-5xl">Our Approach</h2>
          <ul className="grid gap-6 md:grid-cols-2 md:gap-8">
            {approach.map(([Icon, heading, text, tone]) => (
              <li key={heading} className={`rounded-3xl border p-8 ${tone}`}>
                <Icon size={32} aria-hidden="true" />
                <h3 className="mb-3 mt-6 text-2xl font-bold text-white">{heading}</h3>
                <p className="leading-relaxed text-gray-200">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container mx-auto grid gap-10 px-6 py-20 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-3xl font-bold leading-tight text-white md:text-5xl">What You Can Expect From Us</h2>
          <AskPanel title="Want to know how this would work for your project?" shapes={["list", "chat", "shield"]} location="about_expect" className="mt-10 lg:max-w-80" />
        </div>
        <dl className="divide-y divide-white/10 border-y border-white/10">
          {practices.map(([term, text]) => (
            <div key={term} className="py-6">
              <dt className="text-xl font-semibold text-white">{term}</dt>
              <dd className="mt-2 leading-relaxed text-gray-300">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container mx-auto grid items-center gap-12 px-6 pb-24 lg:grid-cols-[3fr_2fr]">
        <div>
        <h2 className="text-3xl font-bold text-white md:text-4xl">Where We Work</h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-300">
          Our team is in {company.addressDisplay}, and works remotely with clients in other countries. We do not have offices
          in the countries we serve. Our US address, {company.usMailingAddress.display}, is for post only.
        </p>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-300">
          Read <Link href="/why-agile" className="text-white underline decoration-primary underline-offset-4 hover:text-primary">why clients choose us</Link>, see{" "}
          <Link href="/case-studies" className="text-white underline decoration-primary underline-offset-4 hover:text-primary">our case studies</Link>, or look at{" "}
          <Link href="/products" className="text-white underline decoration-primary underline-offset-4 hover:text-primary">products we have built ourselves</Link>.
        </p>
        </div>
        <LazyGlobe markers={globeMarkers} connections={globeConnections} />
      </section>
    </div>
  );
}
