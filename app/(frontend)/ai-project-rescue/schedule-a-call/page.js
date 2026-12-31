import Link from "next/link";
import BookingCalendar from "@/components/rescue/BookingCalendar";
import CallRequestForm from "@/components/rescue/CallRequestForm";
import DotArt from "@/components/graphics/DotArt";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { hub } from "@/data/rescue/hub";
import { CALL_PATH, booking, callLabel } from "@/lib/rescue/booking";
import { buildMetadata } from "@/lib/seo";

// A task page rather than a search landing page, so it stays out of the index and the sitemap.
export const metadata = buildMetadata({
  title: `${callLabel} About Your Project | Agile Digital Edge`,
  description: "Talk to a specialist about a website, app, store or automation that you started with AI.",
  path: CALL_PATH,
  robots: { index: false, follow: true },
});

const bring = [
  "What you are building, in one sentence",
  "The tool or tools you used",
  "What you expected to happen, and what happens instead",
  "A link to the project, if it is online",
];

export default function ScheduleCallPage() {
  return (
    <div className="container mx-auto px-6 pb-20 pt-32 text-white md:pt-36">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: hub.name, path: hub.path },
          { name: callLabel, path: CALL_PATH },
        ]}
      />
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div>
          <h1 className="text-balance text-4xl font-bold leading-tight md:text-5xl">Talk Through Your Project</h1>
          <p className="mt-5 text-lg leading-relaxed text-neutral-200">
            Tell us where you are stuck, and a specialist will discuss the next step with you. No technical knowledge required.
          </p>
          <h2 className="mt-9 text-xl font-semibold">Helpful to have ready</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-neutral-300">
            {bring.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="mt-6 leading-relaxed text-neutral-300">
            Would you rather write it down?{" "}
            <Link href={`${hub.path}#explain`} className="font-medium text-white underline decoration-primary underline-offset-4 hover:text-primary">
              Explain your problem
            </Link>
            .
          </p>
          <DotArt shapes={["chat", "check", "phone"]} className="mt-10 hidden h-64 w-64 lg:block" />
        </div>
        <div>
          {booking ? (
            <section className="mb-12 rounded-3xl border border-white/15 bg-neutral-950 p-5 sm:p-9">
              <h2 className="mb-3 text-2xl font-bold">Choose a time</h2>
              <BookingCalendar location="schedule_page" />
            </section>
          ) : null}
          <h2 className="mb-2 text-2xl font-bold">{booking ? "No time that suits you?" : "Request a call"}</h2>
          <p className="mb-6 leading-relaxed text-neutral-300">Leave your details and we will contact you to agree a time.</p>
          <CallRequestForm />
        </div>
      </div>
    </div>
  );
}
