import { Stethoscope, Landmark, ShoppingBag, Building2, Activity, Rocket, GraduationCap, Plane, Truck, Car, Film, Leaf } from "lucide-react";
import Link from "next/link";
import PageEvent from "@/components/analytics/PageEvent";
import SelectedWork from "@/components/SelectedWork";

const industries = [
  {
    title: "Healthcare & Pharma",
    desc: "Websites and platforms for healthcare, pharmaceutical, and event organizations.",
    icon: <Stethoscope size={48} strokeWidth={1.5} />,
    gradient: "from-emerald-400 to-teal-600",
  },
  {
    title: "Fintech & Banking",
    desc: "Payment integrations, portals, and dashboards.",
    icon: <Landmark size={48} strokeWidth={1.5} />,
    gradient: "from-blue-400 to-indigo-600",
  },
  {
    title: "E-Commerce & Retail",
    desc: "Online stores, Shopify apps, and platform migrations.",
    icon: <ShoppingBag size={48} strokeWidth={1.5} />,
    gradient: "from-purple-400 to-pink-600",
  },
  {
    title: "Real Estate & Architecture",
    desc: "Property listings, project showcases, and enquiry flows.",
    icon: <Building2 size={48} strokeWidth={1.5} />,
    gradient: "from-orange-400 to-red-600",
  },
  {
    title: "Sports & Fitness",
    desc: "Stores, booking, and apps for sports and fitness brands.",
    icon: <Activity size={48} strokeWidth={1.5} />,
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    title: "SaaS & Startups",
    desc: "MVPs, dashboards, and full-stack product development.",
    icon: <Rocket size={48} strokeWidth={1.5} />,
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    title: "Education & EdTech",
    desc: "Learning platforms, course websites, and student portals.",
    icon: <GraduationCap size={48} strokeWidth={1.5} />,
    gradient: "from-rose-400 to-pink-600",
  },
  {
    title: "Travel & Hospitality",
    desc: "Booking flows and websites for travel and hospitality.",
    icon: <Plane size={48} strokeWidth={1.5} />,
    gradient: "from-sky-400 to-cyan-500",
  },
  {
    title: "Logistics & Supply Chain",
    desc: "Tracking, fleet, and warehouse tools with clear reporting.",
    icon: <Truck size={48} strokeWidth={1.5} />,
    gradient: "from-violet-400 to-purple-600",
  },
  {
    title: "Automotive & Mobility",
    desc: "Websites, booking tools, and customer portals.",
    icon: <Car size={48} strokeWidth={1.5} />,
    gradient: "from-red-500 to-orange-600",
  },
  {
    title: "Media & Entertainment",
    desc: "Content websites and media platforms.",
    icon: <Film size={48} strokeWidth={1.5} />,
    gradient: "from-pink-500 to-rose-600",
  },
  {
    title: "Green Energy & Utilities",
    desc: "Websites, portals, and dashboards for energy businesses.",
    icon: <Leaf size={48} strokeWidth={1.5} />,
    gradient: "from-green-400 to-emerald-600",
  },
];

export default function Work() {
  return (
    <div className="pt-40 pb-20 min-h-screen bg-dark-blue">
      <PageEvent name="portfolio_view" />
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">Industries We Serve</span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Industries and Selected Work</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            We build websites, stores, and software for businesses in a range of industries. Here is where we can help, along with some of our client projects.
          </p>
        </div>

        <h2 className="sr-only">Industries</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((item, index) => (
            <div
              key={index}
              className="industry-card group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:bg-white/10 hover:shadow-2xl hover:shadow-primary/10"
            >
              {/* Hover Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-500 bg-gradient-to-br ${item.gradient} shadow-lg shadow-black/20`}>
                  {item.icon}
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {item.desc}
                </p>

              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <p className="text-gray-400 mb-6">Don&apos;t see your industry?</p>
          <Link href="/contact" className="inline-flex items-center px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 hover:scale-105 transition-all duration-300 shadow-lg shadow-primary/25">
            Let&apos;s Discuss Your Needs
          </Link>
        </div>
      </div>

      <div className="mt-20">
        <SelectedWork showAllLink={false} />
      </div>

      <div className="mt-16 text-center">
        <Link href="/case-studies" className="font-medium text-primary transition-colors hover:text-white">
          See all our case studies
        </Link>
      </div>
    </div>
  );
}
