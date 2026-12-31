"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";

const HEADER_HEIGHT = 120;

// One set of markup for both layouts: an accordion on small screens, and a list with a
// detail panel on large ones. Every panel stays in the HTML so search engines can read it.
export default function SeoServiceExplorer({ services }) {
  const [active, setActive] = useState(0);
  const buttons = useRef([]);

  function open(index) {
    setActive(index);
    // Closing a longer panel above can push the chosen heading off screen on phones.
    requestAnimationFrame(() => {
      const button = buttons.current[index];
      if (button && button.getBoundingClientRect().top < HEADER_HEIGHT) {
        window.scrollBy({ top: button.getBoundingClientRect().top - HEADER_HEIGHT });
      }
    });
  }

  return (
    <div className="mt-12 grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-rows-[repeat(7,auto)_1fr] lg:gap-x-8 lg:gap-y-2">
      {services.map((service, index) => {
        const isActive = active === index;
        return (
          <div key={service.title} className="contents">
            <h3 className="lg:col-start-1">
              <button
                ref={(node) => {
                  buttons.current[index] = node;
                }}
                type="button"
                id={`seo-service-${index}`}
                aria-expanded={isActive}
                aria-controls={`seo-panel-${index}`}
                onClick={() => open(index)}
                className={`flex w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-left text-lg font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:text-xl ${
                  isActive ? "bg-primary text-black" : "bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                {service.title}
                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 transition-transform lg:-rotate-90 ${isActive ? "rotate-180" : ""}`}
                />
              </button>
            </h3>
            <div
              id={`seo-panel-${index}`}
              role="region"
              aria-labelledby={`seo-service-${index}`}
              hidden={!isActive}
              className="rounded-2xl border border-white/10 bg-neutral-900 p-6 md:p-10 lg:col-start-2 lg:row-span-full lg:row-start-1 lg:min-h-[34rem]"
            >
              <p className="text-xl font-semibold leading-snug text-white text-pretty md:text-2xl">{service.description}</p>
              {service.definitions ? (
                <dl className="mt-7 grid gap-6 md:grid-cols-2">
                  {service.definitions.map((definition) => (
                    <div key={definition.term} className="border-t-2 border-primary pt-4">
                      <dt className="font-bold text-white">{definition.term}</dt>
                      <dd className="mt-2 leading-relaxed text-neutral-300">{definition.text}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              <h4 className="mt-8 font-bold text-neutral-400">{service.definitions ? "Our approach includes" : "What we work on"}</h4>
              <ul className="mt-4 grid gap-x-8 gap-y-3.5 md:grid-cols-2">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-3 text-neutral-100">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-secondary" />
                    {item}
                  </li>
                ))}
              </ul>
              {service.note ? <p className="mt-8 max-w-prose leading-relaxed text-neutral-400">{service.note}</p> : null}
              {service.link ? (
                <Link href={service.link.href} className="mt-8 inline-flex items-center gap-2 font-bold text-primary hover:text-white">
                  {service.link.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
