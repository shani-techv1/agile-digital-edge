import Link from "next/link";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import DotArt from "@/components/graphics/DotArt";
import ContactForm from "@/components/contact/ContactForm";
import JsonLd from "@/components/seo/JsonLd";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, organizationId, webPageSchema } from "@/lib/schema";

const path = "/contact";
const title = "Contact Us About Your Project | Agile Digital Edge";
const description =
  "Tell Agile Digital Edge about your website, app, store, CMS migration or agency partnership. Email, call or send a project enquiry and we will reply by email.";

export const metadata = buildMetadata({ title, description, path });

const details = [
  { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}`, tone: "text-primary" },
  { icon: Phone, label: "Phone", value: company.phoneDisplay, href: company.phoneHref, tone: "text-secondary" },
  { icon: MapPin, label: "Location", value: company.addressDisplay, tone: "text-accent-blue" },
  { icon: Send, label: "US mailing address (post only)", value: company.usMailingAddress.display, tone: "text-gray-300" },
];

const nextSteps = [
  ["We read your message", "We also check any links you send."],
  ["We reply by email", "You get our questions, or we suggest a call if that is quicker."],
  ["You receive a written scope", "If the project is a fit, this comes before any work starts."],
];

export default function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-hidden pb-20 pt-40">
      <JsonLd
        data={[
          webPageSchema({ type: "ContactPage", name: title, description, path, about: { "@id": organizationId } }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path },
          ]),
        ]}
      />
      <div aria-hidden="true" className="absolute right-0 top-0 -z-10 h-full w-1/2 bg-gradient-to-l from-primary/5 to-transparent" />

      <div className="container mx-auto flex flex-col gap-16 px-6 lg:flex-row">
        <div className="ade-rise lg:w-1/3">
          <h1 className="mb-6 text-4xl font-bold text-white md:text-6xl">Contact Agile Digital Edge</h1>
          <p className="mb-10 text-xl text-gray-300">
            Tell us about your website, app, store or migration. We will reply by email with questions or a practical next step.
          </p>
          <ul className="space-y-7">
            {details.map(({ icon: Icon, label, value, href, tone }) => (
              <li key={label} className="flex items-start gap-4">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 ${tone}`}>
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <h2 className="mb-1 text-lg font-bold text-white">{label}</h2>
                  {href ? (
                    <a href={href} className="break-words text-gray-300 underline-offset-4 hover:text-white hover:underline">{value}</a>
                  ) : (
                    <p className="text-gray-300">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <DotArt shapes={["chat", "check", "mail"]} className="mt-16 hidden h-72 w-72 lg:block" />
        </div>

        <div className="lg:w-2/3">
          <ContactForm />
        </div>
      </div>

      <section className="container mx-auto mt-20 px-6">
        <h2 className="text-3xl font-bold text-white">What happens next</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {nextSteps.map(([heading, text], index) => (
            <li key={heading} className="border-t-2 border-primary pt-5">
              <h3 className="text-xl font-semibold text-white">{index + 1}. {heading}</h3>
              <p className="mt-2 leading-relaxed text-gray-300">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-gray-300">
          Stuck with something you started using AI?{" "}
          <Link href="/ai-project-rescue#explain" data-cta="project_rescue_cta_click" data-cta-location="contact_page" className="text-white underline decoration-primary underline-offset-4 hover:text-primary">
            Explain the problem step by step
          </Link>
          .
        </p>
        <p className="mt-4 text-gray-300">
          Running an agency?{" "}
          <Link href="/white-label-software-developer" className="text-white underline decoration-primary underline-offset-4 hover:text-primary">
            See how white-label work is arranged
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
