import Link from "next/link";

const steps = [
  ["You win and manage the client", "Price, strategy, communication and final approval stay with your agency."],
  ["We estimate and build", "You receive scope, assumptions and exclusions you can use in your own proposal."],
  ["You review, then deliver", "Work arrives on staging without our name, and launches under your brand."],
];

export default function AgencyPartnership({ markets }) {
  return (
    <section className="border-y border-white/10 bg-neutral-950 py-20 md:py-24">
      <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-3xl font-bold leading-tight text-white md:text-5xl">A Development Team Behind Your Agency</h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-300">
            Agencies use us when a project needs skills they do not have, or when the team is already full. We can sign an
            NDA, and we do not contact your clients unless you ask us to.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/white-label-software-developer"
              data-cta="service_cta_click"
              data-cta-location="home_agencies"
              className="rounded-full bg-white px-7 py-3.5 font-bold text-black hover:bg-gray-200"
            >
              See How White Label Works
            </Link>
            <Link href="/services/offshore-software-development" className="rounded-full border border-white/30 px-7 py-3.5 font-bold text-white hover:border-white">
              Offshore Development
            </Link>
          </div>
          <p className="mt-8 text-gray-300">
            Guides by market:{" "}
            {markets.map((market, index) => (
              <span key={market.href}>
                {index ? ", " : ""}
                <Link href={market.href} className="font-medium text-white underline decoration-primary underline-offset-4 hover:text-primary">
                  {market.title.replace("White Label Development for ", "")}
                </Link>
              </span>
            ))}
          </p>
        </div>
        <ol className="divide-y divide-white/10 border-y border-white/10">
          {steps.map(([title, text], index) => (
            <li key={title} className="flex gap-5 py-7">
              <span aria-hidden="true" className="text-2xl font-bold text-primary">{index + 1}</span>
              <div>
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-2 leading-relaxed text-gray-300">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
