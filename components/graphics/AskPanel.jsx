import Link from "next/link";
import DotArt from "./DotArt";
import { FAQ_SHAPES } from "./shapes";

// The graphic, a short question and a button. Phones show the question and button only.
export default function AskPanel({
  title = "Still have a question?",
  label = "Ask Our Team",
  href = "/contact",
  shapes = FAQ_SHAPES,
  location,
  className = "",
}) {
  return (
    <div className={`text-center ${className}`}>
      <DotArt shapes={shapes} className="mx-auto hidden aspect-square w-full max-w-[min(20rem,40svh)] lg:block" />
      <p className="text-balance text-lg text-neutral-300 lg:mt-4">{title}</p>
      <Link
        href={href}
        data-cta="book_consultation_click"
        data-cta-location={location}
        className="mt-4 inline-flex min-h-12 items-center rounded-full border border-white/30 px-7 font-bold text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {label}
      </Link>
    </div>
  );
}
