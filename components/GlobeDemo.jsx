import { Globe2 } from "lucide-react";
import Link from "next/link";
import LazyGlobe from "./home/LazyGlobe";

const regions = ["United States", "Australia", "United Kingdom", "Canada"];

export default function GlobeDemo() {
  return (
    <section className="relative overflow-hidden bg-dark-blue py-12 md:py-20">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-3xl bg-[#0a0a0a]">
          <div className="flex min-h-[400px] flex-col md:min-h-[500px] md:flex-row">
            <div className="relative z-10 flex flex-1 flex-col justify-center p-6 sm:p-10 md:p-14">
              <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl lg:text-5xl">
                Working With Clients{" "}
                <span className="bg-gradient-to-r from-blue-400 to-[#00f0ff] bg-clip-text text-transparent">Across Time Zones</span>{" "}
                <Globe2 aria-hidden="true" className="inline h-8 w-8 text-[#00f0ff] md:h-10 md:w-10" />
              </h2>
              <p className="mb-10 max-w-md leading-relaxed text-gray-300">
                We work remotely with businesses and agencies in different countries. Shared working hours, handovers and
                response times are agreed before a project starts.{" "}
                <Link href="/about" className="text-white underline decoration-primary underline-offset-4 hover:text-primary">
                  More about our company
                </Link>
              </p>
              <ul className="flex flex-wrap gap-3">
                {regions.map((region) => (
                  <li key={region} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200">
                    {region}
                  </li>
                ))}
              </ul>
            </div>
            <LazyGlobe />
          </div>
        </div>
      </div>
    </section>
  );
}
