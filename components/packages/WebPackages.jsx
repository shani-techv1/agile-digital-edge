"use client";
import { useState, Fragment } from "react";
import Link from "next/link";
import { Check, X, Info, Flame, Shield } from "lucide-react";
import FaqWithPanel from "@/components/graphics/FaqWithPanel";
import { webPackageFaqs } from "@/data/faqs";

const comparisonCategories = [
  {
    category: "Core Features",
    features: [
      { name: "Setup Fee", tooltip: "One-time initial setup and configuration fee.", values: ["$249", "$349", "$449", "$549"], originalValues: ["$299", "$399", "$499", "$599"] },
      { name: "Website Type", tooltip: "The architecture style of the website.", values: ["Dynamic Website", "Ultra Dynamic Website", "Custom Website", "Ultra Custom Website"] },
      { name: "Website Pages", tooltip: "Number of standard informational pages designed and developed.", values: ["Up to 10 Pages", "Up to 15 Pages", "Up to 30 Pages", "Up to 50 Pages"] },
      { name: "New Logo Design", tooltip: "Custom logo concept design included for your brand.", values: [false, true, true, true] },
      { name: "AI Chat Feature", tooltip: "AI-driven customer chat support widget integrated.", values: [false, true, true, true] },
      { name: "Web Hosting", tooltip: "Premium, ultra-fast hosting setup and support.", values: [true, true, true, true] },
      { name: "Search Engine (SEO) Friendly", tooltip: "Clean markup and structure optimizing search indexability.", values: [true, true, true, true] },
      { name: "Website Pages Content", tooltip: "SEO-optimized copy and layout formatting for page contents.", values: [true, true, true, true] },
      { name: "SEO Keywords Research", tooltip: "Comprehensive keyword target research mapping user intent.", values: [true, true, true, true] },
    ]
  },
  {
    category: "Security & Infrastructure",
    features: [
      { name: "Stock Images", tooltip: "Premium licensed imagery curated for page designs.", values: [true, true, true, true] },
      { name: "Premium Security (SSL)", tooltip: "Secure Sockets Layer certificate encrypting traffic.", values: [true, true, true, true] },
      { name: "Advanced Site Security", tooltip: "Robust security firewalls, anti-malware, and brute-force protection.", values: [false, false, true, true] },
      { name: "Hosted Domain Emails", tooltip: "Personalized professional email addresses on your domain name.", values: ["5", "20", "50", "100"] },
      { name: "Daily Backups", tooltip: "Automated daily point-in-time state backups of website files and databases.", values: [false, true, true, true] },
      { name: "Unlimited Bandwidth", tooltip: "Handles high traffic volumes without throttling constraints.", values: [true, true, true, true] },
      { name: "Unlimited Databases", tooltip: "Create database nodes as required for application needs.", values: [true, true, true, true] },
      { name: "Dedicated Resources", tooltip: "Guaranteed CPU, RAM, and disk resource allocation.", values: [true, true, true, true] },
      { name: "Dedicated IP Address", tooltip: "Isolated IP address distinct from generic shared hosts.", values: [true, true, true, true] },
      { name: "99.9% Uptime Guarantee", tooltip: "SLA-backed hosting uptime reliability assurance.", values: [true, true, true, true] },
      { name: "User-Friendly Admin Panel", tooltip: "CMS dashboard to easily update text, assets, and blog content.", values: [true, true, true, true] },
    ]
  },
  {
    category: "Marketing & Growth Assets",
    features: [
      { name: "Competitors Analysis Report", tooltip: "Audit of competitor keyword, organic visibility, and ranking layouts.", values: [false, false, true, true] },
      { name: "Explainer Video", tooltip: "Custom animation/motion graphics explainer video highlighting services.", values: ["No", "No", "1 Minute", "2 Minutes"] },
      { name: "Customized Contact Forms (Leads)", tooltip: "Bespoke form schemas matching multi-step criteria to gather high-value leads.", values: [false, false, true, true] },
      { name: "Web Maintenance", tooltip: "Hours of technical code edits, performance tuning, and updates.", values: ["50 Hours/year", "75 Hours/year", "100 Hours/year", "200 Hours/year"] },
      { name: "Business Profiles Creation", tooltip: "Citations and listings created on mapping and directory portals.", values: ["5 Profiles", "10 Profiles", "20 Profiles", "30 Profiles"] },
      { name: "Social Media Profile Creation", tooltip: "Setup and branding of Facebook, Instagram, LinkedIn profiles.", values: [false, true, true, true] },
      { name: "Social Media Profile Linking", tooltip: "Integration of links and metadata across assets.", values: [false, true, true, true] },
      { name: "Google Analytics Tracking", tooltip: "Modern GA4 event tracking setup for user journey diagnostics.", values: [true, true, true, true] },
      { name: "Google Search Console Tracking", tooltip: "Sitemap submissions and indexing diagnostics monitoring.", values: [true, true, true, true] },
      { name: "Google eCommerce Tracking", tooltip: "Funnel checkout event tracking mapping sales stats.", values: [false, false, true, true] },
      { name: "Payment Gateway Integration", tooltip: "Secure Stripe, PayPal, or merchant checkout setup.", values: [false, false, true, true] },
    ]
  },
  {
    category: "Support & Reporting",
    features: [
      { name: "Email / Chat Support", tooltip: "Continuous support access for technical queries.", values: [true, true, true, true] },
      { name: "Dedicated Account Manager", tooltip: "Single point-of-contact handling project updates and service requests.", values: [false, false, true, true] },
      { name: "Quarterly Website Progress Report", tooltip: "Diagnostic growth audit summary analyzing traffic and conversions.", values: [false, false, true, true] },
      { name: "Advanced Device Layouts", tooltip: "Fully customizable custom responsiveness for complex layouts.", values: [false, false, false, true] },
    ]
  }
];

const plans = [
  {
    name: "Web Essential",
    desc: "Perfect for startups and local businesses looking for a professional start online.",
    monthlyPrice: 15,
    originalMonthlyPrice: 65,
    yearlyPrice: 949,
    originalYearlyPrice: 999,
    setupFee: 249,
    originalSetupFee: 299,
    badge: "Startup Choice",
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/30",
    glowColor: "shadow-blue-500/10",
    popular: false,
  },
  {
    name: "Web Advanced",
    desc: "Ideal for growing brands requiring a dynamic website with custom logo design.",
    monthlyPrice: 99,
    originalMonthlyPrice: 149,
    yearlyPrice: 1949,
    originalYearlyPrice: 1999,
    setupFee: 349,
    originalSetupFee: 399,
    badge: "Recommended",
    color: "from-emerald-500/20 to-teal-500/20",
    borderColor: "border-emerald-400",
    glowColor: "shadow-emerald-500/20",
    popular: true,
  },
  {
    name: "Web Professional",
    desc: "Designed for established companies wanting explainer videos and payment gateways.",
    monthlyPrice: 149,
    originalMonthlyPrice: 199,
    yearlyPrice: 2949,
    originalYearlyPrice: 2999,
    setupFee: 449,
    originalSetupFee: 499,
    badge: "Professional Choice",
    color: "from-violet-500/20 to-purple-500/20",
    borderColor: "border-violet-500/30",
    glowColor: "shadow-violet-500/10",
    popular: false,
  },
  {
    name: "Web Enterprise",
    desc: "Enterprise-grade digital infrastructure with complete support, high security, and extensive marketing assets.",
    monthlyPrice: 249,
    originalMonthlyPrice: 299,
    yearlyPrice: 3949,
    originalYearlyPrice: 3999,
    setupFee: 549,
    originalSetupFee: 599,
    badge: "Enterprise Tier",
    color: "from-amber-500/20 to-orange-500/20",
    borderColor: "border-amber-500/30",
    glowColor: "shadow-amber-500/10",
    popular: false,
  }
];

// Only list features that every plan includes in the comparison table above.
const globalCommonFeatures = [
  "Responsive design for desktop, tablet, and mobile",
  "SEO-friendly markup and page structure",
  "Page content and SEO keyword research",
  "Web hosting with an SSL certificate",
  "Licensed stock images",
  "Domain-based email accounts",
  "User-friendly admin panel",
  "Google Analytics and Search Console setup",
  "Annual web maintenance hours",
  "Email and chat support"
];

const whyOptCards = [
  {
    title: "Custom Website Design",
    desc: "Layouts designed around your brand and content.",
    icon: <Shield size={24} className="text-primary" />
  },
  {
    title: "Conversion-Focused Design",
    desc: "Clear page structure and calls to action that guide visitors to enquire or buy.",
    icon: <Flame size={24} className="text-accent-green" />
  },
  {
    title: "Affordable Packages",
    desc: "Flexible pricing suitable for startups and enterprises.",
    icon: <Info size={24} className="text-yellow-400" />
  },
  {
    title: "End-to-End Development",
    desc: "Complete solutions from design to deployment.",
    icon: <Check size={24} className="text-purple-400" />
  },
  {
    title: "Security & Performance",
    desc: "Managed hosting with an SSL certificate included.",
    icon: <Shield size={24} className="text-blue-400" />
  }
];

export default function WebPackages({ children }) {
  const [billingCycle, setBillingCycle] = useState("monthly"); // "monthly" or "yearly"

  // Calculate annual rate
  const getPlanPrice = (plan) => {
    if (billingCycle === "yearly") {
      return {
        total: plan.yearlyPrice,
        monthlyAvg: Math.round((plan.yearlyPrice / 12) * 100) / 100,
        saving: plan.originalYearlyPrice - plan.yearlyPrice // $50 saving
      };
    }
    return { total: plan.monthlyPrice };
  };

  const getOriginalPlanPrice = (plan) => {
    if (billingCycle === "yearly") {
      return plan.originalYearlyPrice;
    }
    return plan.originalMonthlyPrice;
  };

  return (
    <div className="pt-32 pb-24 min-h-screen relative overflow-hidden bg-black text-white">
      {/* Decorative Glow Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] rounded-full bg-accent-blue/5 blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header Section */}
        <div className="text-center mb-16 ade-rise">
          <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-accent-green bg-emerald-500/10 border border-emerald-500/20 inline-block mb-4">
            Website Design and Development
          </span>
          <h1 className="mx-auto max-w-5xl text-balance text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
            Web Design Packages With Hosting and Maintenance
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Compare four website packages by pages, features, and support, then choose the one that fits your stage of growth.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <div className="bg-white/5 border border-white/10 p-1.5 rounded-full flex items-center">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${billingCycle === "monthly"
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "text-gray-400 hover:text-white"
                  }`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 flex items-center gap-2 ${billingCycle === "yearly"
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "text-gray-400 hover:text-white"
                  }`}
              >
                Yearly Billing
              </button>
            </div>
          </div>
        </div>

        <h2 className="sr-only">Plans and pricing</h2>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-24">
          {plans.map((plan) => {
            const pricing = getPlanPrice(plan);
            const originalPrice = getOriginalPlanPrice(plan);

            return (
              <div
                key={plan.name}
                className={`ade-rise rounded-3xl p-8 border flex flex-col relative transition-all duration-500 hover:scale-[1.03] group ${plan.popular
                  ? `${plan.borderColor} bg-white/[0.07] ${plan.glowColor} shadow-xl scale-[1.02]`
                  : "border-white/10 bg-white/[0.03] hover:border-white/20"
                  }`}
              >
                {/* Popular Glow / Ribbon */}
                {plan.popular && (
                  <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-black bg-gradient-to-r from-accent-green to-primary shadow-lg">
                    {plan.badge}
                  </span>
                )}
                {!plan.popular && (
                  <span className="absolute top-4 right-6 text-[10px] font-semibold text-gray-400 tracking-wider uppercase">
                    {plan.badge}
                  </span>
                )}

                {/* Plan Title */}
                <h3 className="text-2xl font-bold text-white mb-2 tracking-wide">{plan.name}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6 min-h-12">{plan.desc}</p>

                {/* Plan Pricing */}
                <div className="mb-6 flex flex-col justify-end">
                  {billingCycle === "monthly" ? (
                    <div>
                      <div className="flex items-baseline gap-2">
                        {/* Discount display */}
                        <span className="text-gray-400 text-lg line-through font-semibold">${plan.originalMonthlyPrice}</span>
                        <span className="text-5xl font-extrabold text-white tracking-tight">${plan.monthlyPrice}</span>
                        <span className="text-gray-400 text-sm">/mo</span>
                      </div>
                      {/* <p className="text-xs text-accent-green font-semibold mt-1">✓ Lifetime Discount Applied (-$50/mo)</p> */}
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-gray-400 text-lg line-through font-semibold">${originalPrice}</span>
                        <span className="text-5xl font-extrabold text-white tracking-tight">${pricing.total}</span>
                        <span className="text-gray-400 text-sm">/yr</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        {/* Equivalent to <span className="text-white font-bold">${pricing.monthlyAvg}/mo</span> */}
                      </p>
                      {/* <p className="text-xs text-accent-green font-semibold mt-1">✓ Lifetime Discount Applied (-$50/yr)</p> */}
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                <Link
                  href={`/contact#plan=${encodeURIComponent(plan.name)}`}
                  data-cta="request_quote_click"
                  data-cta-location="pricing_card"
                  data-cta-service={plan.name}
                  className={`w-full py-3.5 rounded-xl font-semibold tracking-wide transition-all duration-300 text-center block ${plan.popular
                    ? "bg-gradient-to-r from-primary to-accent-green hover:shadow-lg hover:shadow-accent-green/10 text-black font-bold"
                    : "bg-white/10 hover:bg-white/15 text-white hover:border-white/30 border border-white/5"
                    }`}
                >
                  Get Started
                </Link>
              </div>
            );
          })}
        </div>

        {/* Detailed Comparison Table Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Compare Features &amp; Capabilities</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              See exactly what each package includes before you decide.
            </p>
          </div>

          <div className="w-full overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="py-6 px-6 font-semibold text-white text-base w-[30%]">Plan Specifications</th>
                  {plans.map((p) => (
                    <th key={p.name} className="py-6 px-6 font-bold text-center w-[17.5%]">
                      <div className="flex flex-col items-center">
                        <span className="text-white text-sm uppercase tracking-wider">{p.name}</span>
                        <span className="text-accent-green font-bold text-base mt-1">
                          {billingCycle === "monthly" ? `$${p.monthlyPrice}/mo` : `$${p.yearlyPrice}/yr`}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonCategories.map((category) => (
                  <Fragment key={category.category}>
                    {/* Category Title Row */}
                    <tr className="bg-white/[0.03] border-b border-white/5">
                      <td colSpan={5} className="py-4 px-6 font-bold text-xs uppercase tracking-widest text-primary">
                        {category.category}
                      </td>
                    </tr>
                    {category.features.map((feat) => (
                      <tr key={feat.name} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors">
                        <td className="py-4 px-6 font-medium text-gray-300 flex items-center gap-2 group cursor-help">
                          {feat.name}
                          <div className="relative inline-block">
                            <Info size={13} className="text-gray-500 hover:text-white transition-colors" />
                            {/* Hover Tooltip */}
                            <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block w-64 bg-gray-900 border border-white/10 text-xs text-gray-300 p-3 rounded-xl shadow-xl z-50">
                              {feat.tooltip}
                            </div>
                          </div>
                        </td>
                        {feat.values.map((val, idx) => (
                          <td key={idx} className="py-4 px-6 text-center">
                            {typeof val === "boolean" ? (
                              val ? (
                                <div className="flex justify-center text-accent-green">
                                  <Check size={20} className="stroke-[3]" />
                                </div>
                              ) : (
                                <div className="flex justify-center text-red-500/50">
                                  <X size={18} />
                                </div>
                              )
                            ) : (
                              <div className="flex flex-col items-center">
                                {/* Discount details in comparison table */}
                                {feat.name === "Setup Fee" ? (
                                  <div className="flex items-center gap-1.5 justify-center">
                                    <span className="text-xs text-gray-500 line-through">{feat.originalValues[idx]}</span>
                                    <span className="font-bold text-white">{val}</span>
                                  </div>
                                ) : (
                                  <span className="text-gray-200 font-semibold">{val}</span>
                                )}
                              </div>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* NEW: Included Features (Common to all packages) Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
              Features Common to All Packages
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Every package, from Web Essential to Web Enterprise, includes the following.
            </p>
          </div>

          <div className="max-w-3xl mx-auto p-8 md:p-12 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md">
            <h3 className="text-xl font-bold text-center text-white mb-8 bg-gradient-to-r from-primary to-accent-green bg-clip-text text-transparent uppercase tracking-wider">
              Included Features
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
              {globalCommonFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <Check size={18} className="text-accent-green shrink-0 mt-1 stroke-[3]" />
                  <span className="text-gray-300 font-medium text-sm leading-relaxed">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* NEW: Why Opt for Agile Digital Edge Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
              Why Opt for Agile Digital Edge&apos;s Web Design Services?
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Agile Digital Edge builds modern, secure websites designed around what your visitors need to do next.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {whyOptCards.slice(0, 3).map((card, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                  {card.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{card.desc}</p>
              </div>
            ))}
            {/* Center the bottom two cards on larger screens */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:col-span-2 lg:col-span-3 lg:w-[67%] lg:mx-auto">
              {whyOptCards.slice(3).map((card, idx) => (
                <div key={idx} className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                    {card.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-24">{children}</div>


        {/* FAQ Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-400">Everything you need to know about our web design services and agreements.</p>
          </div>

          <FaqWithPanel faqs={webPackageFaqs} location="web_packages_faq" />
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-t from-primary/10 to-transparent border border-white/5 rounded-3xl p-12 md:p-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
          <h2 className="text-3xl md:text-6xl font-extrabold text-white mb-6">
            Ready to Plan Your Website?
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Tell us what the website needs to do. We build on solid technical SEO foundations; search rankings also depend on competition, content, and ongoing work, so we do not guarantee positions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact#plan=Web%20Advanced"
              data-cta="request_quote_click"
              data-cta-location="page_end"
              className="px-8 py-4 bg-primary rounded-full font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all duration-300 transform hover:scale-[1.03] text-base"
            >
              Start Free Consultation
            </Link>
            <Link
              href="/case-studies"
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-semibold text-gray-300 hover:bg-white/10 hover:text-white transition-all duration-300 text-base"
            >
              View Case Studies
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
