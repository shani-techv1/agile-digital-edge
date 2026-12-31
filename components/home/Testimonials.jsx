import { visibleTestimonials } from "../../data/testimonials";
import ReviewWall from "./ReviewWall";

export default function Testimonials() {
  const reviews = visibleTestimonials();
  if (!reviews.length) return null;

  return (
    <section className="relative overflow-hidden border-t border-white/10 py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 h-[32rem] w-[32rem] rounded-full bg-primary/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[28rem] w-[28rem] rounded-full bg-secondary/10 blur-3xl" />
      <div className="container relative mx-auto px-6">
        {reviews[0].sample ? (
          <p className="mb-8 rounded-xl bg-amber-300 px-4 py-3 font-semibold text-black">
            Design preview with placeholder text. This section stays hidden on the live site until a real review is added.
          </p>
        ) : null}
        <ReviewWall reviews={reviews} />
      </div>
    </section>
  );
}
