import Link from "next/link";
import { ArrowRight, Bot, Code, Handshake, Megaphone, Palette, RefreshCw, ShoppingBag, Smartphone } from "lucide-react";

const areas = [
  {
    icon: Code,
    title: "Web development",
    href: "/services/web-development",
    desc: "Business websites, portals and web applications that your team can run after launch.",
    links: [["Next.js", "/services/nextjs-development"], ["React", "/services/react-development"], ["WordPress", "/services/wordpress-development"]],
    tone: "text-blue-400 bg-blue-400/10",
  },
  {
    icon: Smartphone,
    title: "Mobile app development",
    href: "/services/mobile-app-development",
    desc: "iOS and Android apps, with the backend and store release included in the plan.",
    links: [["Flutter", "/services/flutter-development"], ["React Native", "/services/react-native-development"]],
    tone: "text-pink-400 bg-pink-400/10",
  },
  {
    icon: ShoppingBag,
    title: "Ecommerce development",
    href: "/services/ecommerce-development",
    desc: "New stores, redesigns, integrations and custom features for stores that already sell.",
    links: [["Shopify", "/services/shopify-development"], ["Shopify apps", "/services/shopify-app"], ["WooCommerce", "/services/woocommerce-development"], ["BigCommerce", "/services/bigcommerce-development"]],
    tone: "text-emerald-400 bg-emerald-400/10",
  },
  {
    icon: Bot,
    title: "AI and automation",
    href: "/services/ai-automation",
    desc: "Remove repetitive work from enquiries, documents, support and reporting.",
    links: [["AI chatbots", "/services/ai-chatbot-development"]],
    tone: "text-cyan-400 bg-cyan-400/10",
  },
  {
    icon: RefreshCw,
    title: "Migration and maintenance",
    href: "/services/cms-migration",
    desc: "Leave an old CMS with your content and URLs planned, then keep the new site healthy.",
    links: [["Custom CMS to WordPress", "/services/custom-cms-to-wordpress-migration"], ["Migration SEO", "/services/website-migration-seo"], ["Maintenance", "/services/website-maintenance"]],
    tone: "text-orange-400 bg-orange-400/10",
  },
  {
    icon: Megaphone,
    title: "Digital marketing",
    href: "/services/seo",
    desc: "SEO, paid advertising and social media, with published monthly packages.",
    links: [["Technical SEO", "/services/technical-seo"], ["AEO and GEO", "/services/aeo-geo"], ["SMO packages", "/smo-packages"]],
    tone: "text-purple-400 bg-purple-400/10",
  },
];

export default function ServicesPreview() {
  return (
    <section className="relative z-10 bg-black/[0.96] py-20 md:py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white md:text-5xl">What We Build and Support</h2>
            <p className="mt-4 max-w-2xl text-lg text-gray-300">
              One team for websites, apps, stores and the marketing that brings people to them.
            </p>
          </div>
          <Link href="/services" className="inline-flex shrink-0 items-center gap-2 font-semibold text-primary hover:text-white">
            See all services <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {areas.map(({ icon: Icon, title, href, desc, links, tone }) => (
            <li key={href} className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-7 transition-colors hover:border-primary/40">
              <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl ${tone}`}>
                <Icon size={28} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-white">
                <Link href={href} className="hover:text-primary">{title}</Link>
              </h3>
              <p className="mt-3 leading-relaxed text-gray-300">{desc}</p>
              <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
                {links.map(([label, to]) => (
                  <li key={to}>
                    <Link href={to} className="inline-block py-1 text-sm font-medium text-gray-300 underline decoration-white/30 underline-offset-4 hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Link href="/services/ui-ux-design" className="flex items-start gap-5 rounded-2xl border border-white/10 p-6 transition-colors hover:border-white/40">
            <Palette className="mt-1 shrink-0 text-green-400" size={26} aria-hidden="true" />
            <span>
              <span className="block text-lg font-bold text-white">UI/UX design</span>
              <span className="mt-1 block text-gray-300">Clear interfaces designed and tested before they are built.</span>
            </span>
          </Link>
          <Link href="/services/hire-dedicated-developers" className="flex items-start gap-5 rounded-2xl border border-white/10 p-6 transition-colors hover:border-white/40">
            <Handshake className="mt-1 shrink-0 text-primary" size={26} aria-hidden="true" />
            <span>
              <span className="block text-lg font-bold text-white">Dedicated developers</span>
              <span className="mt-1 block text-gray-300">Add one developer or a full team to your own process.</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
