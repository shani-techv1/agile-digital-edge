import Link from "next/link";
import Image from "next/image";
import { Linkedin, Instagram } from "lucide-react";
import { company } from "../data/company";

const socialIcons = { linkedin: Linkedin, instagram: Instagram };

export default function Footer({ hubs, markets }) {
  return (
    <footer className="bg-dark-blue pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="text-2xl font-bold tracking-tight text-white group">
              <Image src="/logo/logo.webp" alt="Agile Digital Edge" width={160} height={85} className="h-auto w-40" />
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Web, mobile, ecommerce and AI development for businesses and agencies.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-6">Explore</h2>
            <ul className="space-y-4">
              {[
                { name: "Home", href: "/" },
                { name: "Services", href: "/services" },
                ...(hubs?.solutions ? [{ name: "Solutions", href: "/solutions" }] : []),
                ...(hubs?.industries ? [{ name: "Industries", href: "/industries" }] : []),
                { name: "Case Studies", href: "/case-studies" },
                { name: "Free Ecommerce Audit", href: "/free-ecommerce-audit" },
                { name: "Work", href: "/work" },
                { name: "Our Products", href: "/products" },
                { name: "About", href: "/about" },
                { name: "Why Agile", href: "/why-agile" },
                { name: "Blog", href: "https://blog.agiledigitaledge.com" },
                { name: "Careers", href: "/careers" },
                { name: "Refer and Earn", href: "/refer-and-earn" },
                { name: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-400 hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-6">Services</h2>
            <ul className="space-y-4">
              {[
                { name: "Web Development", href: "/services/web-development" },
                { name: "Mobile App Development", href: "/services/mobile-app-development" },
                { name: "Ecommerce Development", href: "/services/ecommerce-development" },
                { name: "Shopify App Development", href: "/services/shopify-app" },
                { name: "CMS Migration", href: "/services/cms-migration" },
                { name: "AI Automation", href: "/services/ai-automation" },
                { name: "AI Project Rescue", href: "/ai-project-rescue" },
                { name: "Website Maintenance", href: "/services/website-maintenance" },
                { name: "SEO", href: "/services/seo" },
                { name: "Social Media", href: "/services/social-media-marketing" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-6">Packages</h2>
            <ul className="space-y-4">
              {[
                { name: "Web Design Packages", href: "/web-packages" },
                { name: "SEO Packages", href: "/seo-packages" },
                { name: "PPC Packages", href: "/ppc-packages" },
                { name: "SMO Packages", href: "/smo-packages" },
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-400 hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="text-white font-semibold mb-6 mt-10">For Agencies</h2>
            <ul className="space-y-4">
              {[
                { title: "White Label Development", href: "/white-label-software-developer" },
                { title: "Dedicated Developers", href: "/services/hire-dedicated-developers" },
                ...markets.map(({ title, href }) => ({ href, title: title.replace("White Label Development for ", "") })),
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-400 hover:text-primary transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-6">Connect</h2>
            <div className="flex space-x-4">
              {company.socialProfiles.map(({ network, label, url }) => {
                const Icon = socialIcons[network];
                return (
                  <a
                    key={network}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${company.name} on ${label}`}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a href={`mailto:${company.email}`} className="text-gray-400 hover:text-primary transition-colors">
                  {company.email}
                </a>
              </li>
              <li>
                <a href={company.phoneHref} className="text-gray-400 hover:text-primary transition-colors">
                  {company.phoneDisplay}
                </a>
              </li>
            </ul>
            <h2 className="text-white font-semibold mb-4 mt-10">Official Partner</h2>
            <Image src="/partners/hostinger-partner.webp" alt="Hostinger Partner badge" width={640} height={240} sizes="192px" className="h-auto w-48" />
            <p className="mt-3 text-sm text-gray-400">Hostinger, a trusted hosting partner</p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Agile Digital Edge. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
