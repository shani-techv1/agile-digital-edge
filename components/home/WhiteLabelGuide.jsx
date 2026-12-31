import Link from "next/link";

const stages = [
  ["Before the project", "Client brief, budget and deadline", "Scope, assumptions, exclusions and price"],
  ["During the build", "Design decisions and combined feedback", "Development, testing and progress updates"],
  ["At review", "Final acceptance with your client", "Fixes and a staging site without our name"],
  ["After launch", "First contact for the client", "Defect fixes, updates and new work as agreed"],
];

const links = [
  ["White label WordPress", "/services/white-label-wordpress-development"],
  ["Dedicated developers", "/services/hire-dedicated-developers"],
  ["Offshore development", "/services/offshore-software-development"],
  ["Agencies in Australia", "/white-label-development-australia"],
  ["Agencies in the US", "/white-label-development-usa"],
  ["Agencies in the UK", "/white-label-development-uk"],
];

export default function WhiteLabelGuide() {
  return (
    <section className="mx-auto max-w-7xl border-t border-white/10 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <h2 className="text-3xl font-black tracking-tight md:text-5xl">How White-Label Development Works</h2>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-200">
        In a white-label arrangement, your agency sells and manages the project while our team designs, builds or maintains
        the software behind the scenes. You own the client relationship and approve the work. We deliver under your brand, can
        sign an NDA first, and do not contact your client unless you ask us to.
      </p>
      <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10" tabIndex={0} role="region" aria-label="Who does what at each stage">
        <table className="w-full min-w-[640px] text-left">
          <thead className="bg-white/10">
            <tr>
              {["Stage", "Your agency", "Our team"].map((label) => (
                <th key={label} scope="col" className="px-6 py-4 font-bold">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stages.map(([stage, agency, team]) => (
              <tr key={stage} className="border-t border-white/10 text-slate-300">
                <th scope="row" className="px-6 py-4 font-bold text-white">{stage}</th>
                <td className="px-6 py-4">{agency}</td>
                <td className="px-6 py-4">{team}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="mt-14 text-2xl font-bold">What to check before choosing a partner</h3>
      <ul className="mt-5 grid max-w-5xl gap-x-10 gap-y-3 text-slate-300 md:grid-cols-2">
        {[
          "Who will write the code, and can you speak to them?",
          "What is excluded from the estimate?",
          "Who owns the code, and from what date?",
          "How are defects handled after launch?",
          "Which hours will both teams share?",
          "What happens if your client changes the scope?",
        ].map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
            {item}
          </li>
        ))}
      </ul>
      <h3 className="mt-14 text-2xl font-bold">Find the page closest to your situation</h3>
      <ul className="mt-5 flex flex-wrap gap-3">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="block rounded-xl border border-white/15 px-5 py-3 font-semibold text-slate-200 hover:border-emerald-400 hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
