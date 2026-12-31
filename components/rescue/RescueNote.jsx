import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { hub } from "../../data/rescue/hub";
import { rescueNotes } from "../../data/rescue/notes";

export default function RescueNote({ slug }) {
  const note = rescueNotes[slug];
  if (!note) return null;
  const [question, answer, target] = note;
  return (
    <aside aria-label="AI Project Rescue" className="mb-14 flex flex-col gap-5 rounded-2xl border border-dashed border-white/30 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
      <p className="text-lg leading-relaxed text-neutral-200">
        <strong className="font-semibold text-white">{question}</strong> {answer}
      </p>
      <Link
        href={target ? `${hub.path}/${target}` : hub.path}
        data-cta="project_rescue_cta_click"
        data-cta-location="service_page"
        className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-white underline decoration-primary underline-offset-4 hover:text-primary"
      >
        Get help finishing it <ArrowRight aria-hidden="true" size={17} />
      </Link>
    </aside>
  );
}
