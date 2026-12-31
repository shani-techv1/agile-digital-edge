import Link from "next/link";

const VARIANTS = {
  consult: { label: "Discuss Your Project", href: "/contact", event: "book_consultation_click" },
  audit: { label: "Get a Free Ecommerce Audit", href: "/free-ecommerce-audit", event: "service_cta_click" },
  partner: { label: "Become an Agency Partner", href: "/white-label-software-developer", event: "service_cta_click" },
  migration: { label: "Request a Migration Assessment", href: "/contact#service=cms-migration", event: "request_quote_click" },
};

export function CtaLink({ variant, className = "" }) {
  const item = VARIANTS[variant];
  if (!item) return null;
  return (
    <Link
      href={item.href}
      data-cta={item.event}
      data-cta-location="next_step"
      className={`inline-flex rounded-full px-6 py-3 text-center font-semibold transition ${
        variant === "consult" ? "bg-white text-black hover:bg-neutral-100" : "border border-white/20 text-white hover:border-white"
      } ${className}`}
    >
      {item.label}
    </Link>
  );
}

export function CtaSet() {
  return (
    <section className="container mx-auto px-6 pb-24">
      <h2 className="text-2xl font-semibold">Next step</h2>
      <div className="mt-6 flex flex-wrap gap-3">
        {Object.keys(VARIANTS).map((variant) => (
          <CtaLink key={variant} variant={variant} />
        ))}
      </div>
    </section>
  );
}
