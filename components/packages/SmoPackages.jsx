"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, X, Info } from "lucide-react";
import FaqWithPanel from "@/components/graphics/FaqWithPanel";
import { smoPackageFaqs } from "@/data/faqs";

const plans = [
  {
    name: "SMO Essential",
    desc: "Perfect for small businesses starting their social media branding journey.",
    monthlyPrice: 150,
    originalMonthlyPrice: 200,
    badge: "Branding Tier",
    color: "from-blue-500/20 to-indigo-500/20",
    borderColor: "border-blue-500/30",
    glowColor: "shadow-blue-500/10",
    popular: false,
  },
  {
    name: "SMO Advanced",
    desc: "Ideal for growing brands targeting engagement and sales via promotions.",
    monthlyPrice: 250,
    originalMonthlyPrice: 300,
    badge: "Recommended",
    borderColor: "border-emerald-400",
    glowColor: "shadow-emerald-500/20",
    popular: true,
  },
  {
    name: "SMO Enterprise",
    desc: "Comprehensive strategy including organic postings, paid ads, and remarketing.",
    monthlyPrice: 350,
    originalMonthlyPrice: 400,
    badge: "Enterprise Tier",
    color: "from-amber-500/20 to-orange-500/20",
    borderColor: "border-amber-500/30",
    glowColor: "shadow-amber-500/10",
    popular: false,
  }
];

const tabList = [
  { id: "period", label: "Hours" },
  { id: "organic", label: "Organic Promotion" },
  { id: "paid", label: "Paid Promotion" },
  { id: "remarketing", label: "Remarketing" },
  { id: "activities", label: "SMO Activities" },
  { id: "support", label: "Customer Support" }
];

const comparisonCategories = [
  {
    id: "period",
    category: "Dedicated Project Period",
    features: [
      { name: "No. of Hours per channel", tooltip: "Hours dedicated monthly for managing and optimizing each social channel.", values: ["15 Hours", "40 Hours", "60 Hours"] }
    ]
  },
  {
    id: "organic",
    category: "Organic Promotion Capabilities",
    features: [
      { name: "Competitor analysis", tooltip: "Auditing competitor profiles, hashtag strategies, and post layouts.", values: [true, true, true] },
      { name: "Strategy Formation", tooltip: "Creating custom social posting strategies and tone guides.", values: [true, true, true] },
      { name: "Hashtag creation and promotion", tooltip: "Targeting high-traffic and niche trending hashtags.", values: [true, true, true] },
      { name: "Monthly creative creation", tooltip: "Number of graphic design cards and templates created monthly.", values: ["5 Posts", "8 Posts", "12 Posts"] },
      { name: "Monthly Postings", tooltip: "Number of actual updates posted onto your social feeds.", values: ["5 Posts", "8 Posts", "12 Posts"] },
      { name: "Analytics Tracking", tooltip: "Monitoring impression reach, click metrics, and conversion actions.", values: [true, true, true] },
      { name: "Account Management", tooltip: "Bio optimizations, header updates, and profile configuration.", values: [true, true, true] },
      { name: "Engagement with active communities and groups", tooltip: "Participating in industry-relevant social groups to build brand authority.", values: [true, true, true] },
      { name: "Monthly Reporting", tooltip: "Detailed summary report checking growth patterns and actions.", values: [true, true, true] },
      { name: "Network build-up", tooltip: "Growing target networks and organic profile connection counts.", values: [true, true, true] },
      { name: "Engagement with third-party posts", tooltip: "Interacting with industry posts to widen visual reach.", values: [true, true, true] },
      { name: "Content optimization", tooltip: "Structuring visual titles, captions, and links for search optimization.", values: [true, true, true] }
    ]
  },
  {
    id: "paid",
    category: "Paid Promotion Management",
    features: [
      { name: "Budget Estimate", tooltip: "Estimating required monthly ad spend budgets.", values: [false, true, true] },
      { name: "Setting up campaigns", tooltip: "Creating promotional campaign targets inside social ad managers.", values: [false, true, true] },
      { name: "Ad creative creation", tooltip: "Designing distinct graphic assets specifically for paid social campaigns.", values: [false, true, true] },
      { name: "Daily account optimization", tooltip: "Daily tweaks to ad delivery parameters to lower cost-per-click.", values: [false, true, true] },
      { name: "Setting up sales funnel for conversion objective", tooltip: "Creating targeted ad funnels capturing user leads directly.", values: [false, true, true] },
      { name: "Conversion tracking assisted by Google Analytics", tooltip: "Configuring pixel code integration tracking visitor outcomes.", values: [false, true, true] }
    ]
  },
  {
    id: "remarketing",
    category: "Social Remarketing Structures",
    features: [
      { name: "Creation of audience lists", tooltip: "Grouping past website visitors into remarketing groups.", values: [false, false, true] },
      { name: "Setting up campaigns", tooltip: "Deploying targeted retargeting banners to past visitors.", values: [false, false, true] },
      { name: "Ad creative creation", tooltip: "Designing unique banner card creatives for retargeting.", values: [false, false, true] },
      { name: "Daily account optimization", tooltip: "Daily bid and layout tweaks optimizing conversion rates.", values: [false, false, true] },
      { name: "Setting up sales funnel for conversion objective", tooltip: "Building a secondary funnel capturing return leads.", values: [false, false, true] },
      { name: "Conversion tracking assisted by Google Analytics", tooltip: "Setting up dedicated GA4 tracking variables.", values: [false, false, true] }
    ]
  },
  {
    id: "activities",
    category: "Social Media Optimization Activities",
    features: [
      { name: "Monthly report generation with insights", tooltip: "Review document tracking follower growth, impressions, and clicks.", values: [true, true, true] },
      { name: "Next month's line of action", tooltip: "Providing details of post structures, hashtags, and topics for the upcoming month.", values: [true, true, true] }
    ]
  },
  {
    id: "support",
    category: "Customer Support",
    features: [
      { name: "Email", tooltip: "Direct email contact routes for prompt support.", values: [true, true, true] },
      { name: "Phone", tooltip: "Direct phone contact routes for quick issue resolutions.", values: [true, true, true] },
      { name: "Chat", tooltip: "Direct Slack or WhatsApp chat channels for real-time team response.", values: [true, true, true] }
    ]
  }
];

export default function SmoPackages({ children }) {
  const [activeTab, setActiveTab] = useState("period");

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
            Monthly Social Media Management
          </span>
          <h1 className="mx-auto max-w-5xl text-balance text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
            SMO Packages for Small and Growing Businesses
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-6">
            Three social media optimization plans with clear monthly prices. Essential covers regular posting, Advanced adds paid promotion, and Enterprise adds remarketing.
          </p>
          <p className="text-base text-accent-green font-bold max-w-2xl mx-auto leading-relaxed">
            Select the plan that fits your goals and get started.
          </p>
        </div>

        <h2 className="sr-only">Plans and pricing</h2>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-24">
          {plans.map((plan) => {
            return (
              <div
                key={plan.name}
                className={`ade-rise rounded-3xl p-8 border flex flex-col relative transition-all duration-500 hover:scale-[1.03] group ${plan.popular
                  ? "border-emerald-400 bg-white/[0.07] shadow-xl shadow-emerald-500/20 scale-[1.02]"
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
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-gray-400 text-lg line-through font-semibold">${plan.originalMonthlyPrice}</span>
                      <span className="text-5xl font-extrabold text-white tracking-tight">${plan.monthlyPrice}</span>
                      <span className="font-semibold text-gray-300">/month</span>
                    </div>
                    <p className="mt-2 text-sm text-gray-300">Ad spend is separate</p>
                  </div>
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

        {/* Tabbed Comparison Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 font-display">Capabilities &amp; Features</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Compare what each SMO package includes. Use the tabs to browse categories.
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-8 max-w-4xl mx-auto">
            {tabList.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 rounded-xl text-sm font-semibold tracking-wide border transition-all duration-300 ${activeTab === tab.id
                  ? "bg-primary border-primary text-white shadow-lg shadow-primary/20"
                  : "bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Table Container */}
          <div className="w-full overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="py-6 px-6 font-semibold text-white text-base w-[40%]">Features</th>
                  {plans.map((p) => (
                    <th key={p.name} className="py-6 px-6 font-bold text-center w-[20%]">
                      <div className="flex flex-col items-center">
                        <span className="text-white text-sm uppercase tracking-wider">{p.name}</span>
                        <span className="text-accent-green font-bold text-base mt-1">
                          ${p.monthlyPrice}/mo
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              {comparisonCategories.map((category) => (
                    <tbody key={category.id} hidden={category.id !== activeTab}>
                      {category.features.map((feat) => (
                        <tr key={feat.name} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors">
                          <td className="py-4 px-6 font-medium text-gray-300 flex items-center gap-2 group cursor-help">
                            {feat.name}
                            <div className="relative inline-block">
                              <Info size={13} className="text-gray-500 hover:text-white transition-colors" />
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
                                <span className="text-gray-200 font-semibold">{val}</span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
              ))}
            </table>
          </div>
        </div>

        {/* Why Choose SMO Optimization Section */}
        <div className="mb-24 rounded-3xl p-8 md:p-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent border border-white/10 max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-accent-green bg-emerald-500/10 border border-emerald-500/20 inline-block mb-4">
              Agile Digital Edge Value
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
              Why Choose Agile Digital Edge for Social Media Optimization?
            </h2>
          </div>

          <div className="space-y-6 max-w-3xl mx-auto">
            <div className="flex items-start gap-4">
              <Check size={18} className="text-accent-green shrink-0 mt-1 stroke-[3]" />
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                <span className="text-white font-bold">Monthly Reporting</span> – Clear reports on reach, engagement, and conversions.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <Check size={18} className="text-accent-green shrink-0 mt-1 stroke-[3]" />
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                <span className="text-white font-bold">Custom SMO Packages</span> – Tailored for small businesses, startups, and enterprises.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <Check size={18} className="text-accent-green shrink-0 mt-1 stroke-[3]" />
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                <span className="text-white font-bold">Organic + Paid Techniques</span> – Combine regular posting with paid promotion on Advanced and Enterprise.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <Check size={18} className="text-accent-green shrink-0 mt-1 stroke-[3]" />
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                <span className="text-white font-bold">Professional Social Media Management</span> – Complete account handling, creative design, and audience engagement.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <Check size={18} className="text-accent-green shrink-0 mt-1 stroke-[3]" />
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                <span className="text-white font-bold">Affordable SMO Packages</span> – Published monthly pricing. Ad spend is separate.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-24">{children}</div>


        {/* FAQ Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 font-display">Frequently Asked Questions</h2>
            <p className="text-gray-400">Everything you need to know about our Social Media Optimization packages.</p>
          </div>

          <FaqWithPanel faqs={smoPackageFaqs} location="smo_packages_faq" />
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-t from-primary/10 to-transparent border border-white/5 rounded-3xl p-12 md:p-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
            Ready to Plan Your Social Media?
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-10">
            Tell us which channels matter to your business, and we will recommend a package and a posting plan.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact#plan=SMO%20Advanced"
              data-cta="request_quote_click"
              data-cta-location="page_end"
              className="px-8 py-4 bg-primary rounded-full font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all duration-300 transform hover:scale-[1.03] text-base"
            >
              Request an SMO Proposal
            </Link>
            <Link
              href="/case-studies"
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-semibold text-gray-300 hover:bg-white/10 hover:text-white transition-all duration-300 text-base"
            >
              See Our Case Studies
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
