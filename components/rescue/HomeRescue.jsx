import Link from "next/link";
import { hub, situations } from "../../data/rescue/hub";
import { primaryButton } from "./fields";

export default function HomeRescue() {
  return (
    <section className="border-t border-white/10 bg-black py-20 md:py-24">
      <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <h2 className="text-balance text-3xl font-bold leading-tight text-white md:text-5xl">Started Building With AI but Got Stuck?</h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-300">
            From unfinished websites and broken applications to deployment, integrations and SEO, our experts can help you take the next step.
          </p>
          <Link href={hub.path} data-cta="project_rescue_cta_click" data-cta-location="home" className={`${primaryButton} mt-8`}>
            Get Expert Help
          </Link>
        </div>
        <ul className="space-y-3">
          {[situations[0], situations[3], situations[4]].map(({ says, href }) => (
            <li key={says}>
              <Link
                href={`${hub.path}${href}`}
                data-cta="project_rescue_cta_click"
                data-cta-location="home_example"
                className="block rounded-2xl border border-dashed border-white/30 px-6 py-5 text-lg text-white transition-colors hover:border-primary hover:bg-primary/10"
              >
                “{says}”
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
