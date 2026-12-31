import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudyBySlug } from "../../data/case-studies";

// A client's homepage inside a laptop. The page moves down and back up once, and stops while
// the pointer or keyboard focus is on it.
export default function ProjectScreen({ project, image, className = "" }) {
  const story = caseStudyBySlug[project];
  return (
    <Link
      href={`/case-studies/${project}`}
      className={`group rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary ${className}`}
    >
      <div className="rounded-t-2xl border border-white/20 bg-neutral-900 p-2.5 pb-3 shadow-2xl">
        <div className="project-screen relative aspect-[16/10] overflow-hidden rounded-lg bg-neutral-800">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1280px) 30rem, 24rem"
            loading="lazy"
            className="project-screen-page h-auto w-full max-w-none"
          />
        </div>
      </div>
      <div aria-hidden="true" className="relative -mx-4 h-3 rounded-b-xl bg-gradient-to-b from-neutral-500 to-neutral-700">
        <div className="mx-auto h-1.5 w-20 rounded-b-md bg-neutral-800" />
      </div>
      <p className="mt-6 flex items-center justify-between gap-4">
        <span>
          <span className="block font-semibold text-white">{story.client}</span>
          <span className="block text-sm text-neutral-400">{story.platform} project</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-white underline-offset-4 group-hover:underline">
          See the project <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </p>
    </Link>
  );
}
