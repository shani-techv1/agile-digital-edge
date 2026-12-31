import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

// Sits beside the questions. Phones leave out the links at the bottom.
export default function HelpCard({ title, text, include, note, label, links, href, location, className = "" }) {
  return (
    <div className={`rounded-2xl border border-white/15 bg-neutral-900 p-6 ${className}`}>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 leading-relaxed text-neutral-300">{text}</p>
      <ul className="mt-5 space-y-2.5">
        {include.map((item) => (
          <li key={item} className="flex gap-3 text-neutral-200">
            <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-secondary" />
            {item}
          </li>
        ))}
      </ul>
      <Link
        href={href}
        data-cta="book_consultation_click"
        data-cta-location={location}
        className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-white px-6 font-bold text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {label}
      </Link>
      <p className="mt-3 text-center text-sm text-neutral-400">{note}</p>
      <ul className="mt-5 hidden border-t border-white/10 pt-3 lg:block">
        {links.map(([name, to]) => (
          <li key={to}>
            <Link href={to} className="group flex min-h-11 items-center justify-between gap-4 text-neutral-200 hover:text-white">
              <span className="underline-offset-4 group-hover:underline">{name}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
