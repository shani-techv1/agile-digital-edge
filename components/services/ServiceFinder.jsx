"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import DotArt from "../graphics/DotArt";
import { shapesFor } from "../graphics/shapes";
import { categoryIcon } from "./category-icons";

const intros = {
  "Agency partnerships": "Extra development and SEO capacity, delivered under your agency's name.",
  "Web development": "Websites, portals and business systems, in the technology that suits you.",
  Ecommerce: "New stores, custom features and moves between platforms.",
  "Mobile apps": "Apps for customers and staff, from the first idea to long-term care.",
  "Migration and support": "Move, speed up or look after the website you already have.",
  "AI and automation": "Remove repeated work, with a person in control of what matters.",
  "Digital marketing": "Help the right people find you, then help them get in touch.",
  "Social media": "Content, creators and ads that bring real people to your profiles.",
  "Design and content": "Clear pages, app screens and a brand people recognize.",
};

const goals = [
  ["I need a new website", "/services/web-development"],
  ["I want to sell online", "/services/ecommerce-development"],
  ["My website is slow", "/services/website-speed-optimization"],
  ["My AI-built project is stuck", "/ai-project-rescue"],
  ["I want more visits from Google", "/services/seo"],
  ["My agency needs developers", "/white-label-software-developer"],
];

// Words people type that do not appear in a service's own name or description.
const alsoKnownAs = {
  "/services/dotnet-development": "c# dotnet microsoft",
  "/services/php-laravel-development": "codeigniter",
  "/services/ios-app-development": "apple iphone",
  "/services/android-app-development": "google play",
  "/services/website-speed-optimization": "fast loading core web vitals performance",
  "/services/website-maintenance": "support fix repair broken update",
  "/services/google-ads-management": "ppc adwords paid ads",
  "/services/social-media-marketing": "facebook instagram linkedin smo",
  "/services/meta-ads-management": "facebook instagram paid ads boost",
  "/services/instagram-reels-short-video": "instagram shorts tiktok video editing",
  "/services/influencer-marketing": "influencers creators connect",
  "/services/grow-social-media-followers": "increase instagram followers growth",
  "/services/social-media-management": "facebook instagram linkedin",
  "/services/logo-brand-identity-design": "branding",
  "/services/ai-chatbot-development": "chat bot assistant",
  "/services/ai-integration": "chatgpt openai claude gemini",
  "/services/crm-integration-automation": "hubspot salesforce zoho",
  "/services/cloud-solutions": "aws azure hosting server devops",
  "/services/local-seo": "google maps business profile",
  "/services/ecommerce-development": "online shop store sell",
  "/services/wix-to-wordpress-migration": "move transfer",
  "/services/cms-migration": "move transfer drupal joomla",
  "/ai-project-rescue": "lovable bolt replit cursor chatgpt fix unfinished",
  "/services/ui-ux-design": "figma wireframe",
};

const slug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function findServices(groups, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return groups
    .flatMap((group) => group.items.map((item) => ({ ...item, group: group.title })))
    .map((item) => {
      const title = item.title.toLowerCase();
      const text = `${title} ${item.description} ${item.group} ${alsoKnownAs[item.href] || ""}`.toLowerCase();
      return { item, matches: words.every((word) => text.includes(word)), rank: title.startsWith(words[0]) ? 2 : Number(words.some((word) => title.includes(word))) };
    })
    .filter(({ matches }) => matches)
    .sort((a, b) => b.rank - a.rank)
    .map(({ item }) => item);
}

export default function ServiceFinder({ groups }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(slug(groups[0].title));
  const tabs = useRef(null);
  const input = useRef(null);
  const searching = query.trim().length > 1;
  const results = searching ? findServices(groups, query) : [];
  // The panel beside the search box shows the best matches, so nobody has to scroll to see them.
  const quickLinks = searching ? results.slice(0, 6).map((item) => [item.title, item.href]) : goals;

  // Marks the category that is being read.
  useEffect(() => {
    if (searching) return;
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-30% 0px -65% 0px" },
    );
    groups.forEach((group) => {
      const section = document.getElementById(slug(group.title));
      if (section) seen.observe(section);
    });
    return () => seen.disconnect();
  }, [groups, searching]);

  // Keeps the current category visible in the sideways list on phones.
  useEffect(() => {
    const bar = tabs.current;
    const link = bar?.querySelector(`[href="#${active}"]`);
    if (link && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: link.offsetLeft - 24, behavior: "smooth" });
  }, [active]);

  const clear = () => {
    setQuery("");
    input.current?.focus();
  };

  return (
    <>
      <header className="relative overflow-hidden border-b border-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" />
        <div className="container relative mx-auto grid gap-12 px-6 pb-14 pt-32 md:pb-16 md:pt-40 lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-center lg:gap-16">
          <div>
            <h1 className="max-w-3xl text-balance text-4xl font-bold leading-[1.1] md:text-6xl">Software Development and Digital Marketing Services</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-200">
              We build websites, online stores, mobile apps and AI tools, move websites between platforms, and help people find them. You work directly with the developers, on a defined project or with a dedicated team.
            </p>
            <form role="search" onSubmit={(event) => event.preventDefault()} className="mt-9 max-w-2xl">
              <label htmlFor="service-search" className="font-semibold">What do you need help with?</label>
              <div className="relative mt-3">
                <Search aria-hidden="true" size={20} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  ref={input}
                  id="service-search"
                  type="text"
                  inputMode="search"
                  autoComplete="off"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={(event) => event.key === "Escape" && clear()}
                  placeholder="Try Shopify or slow website"
                  className="h-15 w-full rounded-full border border-white/25 bg-neutral-950 pl-13 pr-14 text-base text-white sm:text-lg placeholder:text-neutral-400 focus:border-primary focus:outline-2 focus:outline-offset-2 focus:outline-primary"
                />
                {query ? (
                  <button type="button" onClick={clear} aria-label="Clear search" className="absolute right-2.5 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-neutral-300 hover:bg-white/10 hover:text-white">
                    <X aria-hidden="true" size={18} />
                  </button>
                ) : null}
              </div>
            </form>
          </div>

          <nav aria-label={searching ? "Best matches" : "Start with your goal"} className="rounded-3xl border border-white/15 bg-neutral-950 p-3 lg:min-h-[22.75rem]">
            <p className="px-4 pb-2 pt-3 text-lg font-bold">{searching ? (results.length ? "Best matches" : "No matching service") : "Or start with your goal"}</p>
            <ul>
              {quickLinks.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} data-cta="service_cta_click" data-cta-location={searching ? "services_search" : "services_goals"} className="group flex min-h-12 items-center justify-between gap-4 rounded-xl px-4 font-medium text-neutral-200 transition-colors hover:bg-primary/20 hover:text-white">
                    {label}
                    <ArrowRight aria-hidden="true" size={18} className="shrink-0 text-blue-300 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
            {searching && !results.length ? (
              <p className="px-4 pb-4 leading-relaxed text-neutral-300">
                Try a shorter word, or <Link href="/contact" className="font-semibold text-blue-300 underline underline-offset-4 hover:text-white">tell us what you need</Link>.
              </p>
            ) : null}
          </nav>
        </div>
      </header>

      <p role="status" className="sr-only">{searching ? `${results.length} services found` : ""}</p>

      {searching ? (
        <section aria-label="Search results" className="container mx-auto min-h-[50vh] px-6 py-14">
          <h2 className="text-2xl font-bold md:text-3xl">
            {results.length ? `${results.length} ${results.length === 1 ? "service" : "services"} for “${query.trim()}”` : `Nothing matches “${query.trim()}”`}
          </h2>
          {results.length ? (
            <ul className="mt-7 grid gap-x-10 md:grid-cols-2">
              {results.map((item) => <ServiceRow key={item.href} item={item} label={item.group} />)}
            </ul>
          ) : (
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-neutral-300">
              Try a shorter word, or <Link href="/contact" className="font-semibold text-blue-300 underline underline-offset-4 hover:text-white">tell us what you need</Link>. We may still be able to help.
            </p>
          )}
        </section>
      ) : (
        <div className="container mx-auto px-6 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
          <nav
            ref={tabs}
            aria-label="Service categories"
            className="sticky top-20 z-30 -mx-6 flex gap-2 overflow-x-auto border-b border-white/10 bg-black/95 px-6 py-3 [scrollbar-width:none] lg:top-32 lg:mx-0 lg:my-14 lg:flex-col lg:gap-1 lg:self-start lg:border-0 lg:bg-transparent lg:p-0"
          >
            {groups.map(({ title }) => {
              const Icon = categoryIcon(title);
              const here = active === slug(title);
              return (
                <a
                  key={title}
                  href={`#${slug(title)}`}
                  aria-current={here ? "true" : undefined}
                  className={`flex min-h-11 shrink-0 items-center gap-3 whitespace-nowrap rounded-full border px-4 text-[15px] font-semibold transition-colors lg:rounded-xl lg:border-transparent ${here ? "border-primary/60 bg-primary/20 text-white" : "border-white/15 text-neutral-300 hover:bg-white/5 hover:text-white"}`}
                >
                  <Icon aria-hidden="true" size={18} className={here ? "text-blue-300" : "text-neutral-400"} />
                  {title}
                </a>
              );
            })}
          </nav>

          <div className="divide-y divide-white/10">
            {groups.map((group) => <Category key={group.title} group={group} />)}
          </div>
        </div>
      )}
    </>
  );
}

function Category({ group }) {
  const [main, ...others] = group.items;
  return (
    <section id={slug(group.title)} className="scroll-mt-32 py-12 md:py-14 lg:scroll-mt-20">
      <h2 className="text-3xl font-bold md:text-4xl">{group.title}</h2>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-neutral-300">{intros[group.title]}</p>

      <Link href={main.href} className="group mt-8 grid items-center gap-6 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/20 to-secondary/10 p-6 transition-colors hover:border-primary sm:p-8 lg:grid-cols-[minmax(0,1fr)_11rem]">
        <span className="block">
          <span className="block text-2xl font-bold md:text-3xl">{main.title}</span>
          <span className="mt-3 block max-w-xl text-lg leading-relaxed text-neutral-200">{main.description}</span>
          <span className="mt-6 inline-flex items-center gap-3 font-bold">
            See this service
            <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-primary text-black transition-transform group-hover:translate-x-1">
              <ArrowRight size={18} />
            </span>
          </span>
        </span>
        <DotArt shapes={shapesFor({ group: group.title })} className="pointer-events-none hidden aspect-square w-full lg:block" />
      </Link>

      <ul className="mt-4 grid gap-x-10 md:grid-cols-2">
        {others.map((item) => <ServiceRow key={item.href} item={item} />)}
        {others.length % 2 ? (
          <ServiceRow item={{ href: "/contact", title: "Need something else?", description: "Tell us what you have in mind and we will say if we can help." }} />
        ) : null}
      </ul>
    </section>
  );
}

function ServiceRow({ item, label }) {
  return (
    <li className="border-b border-white/10">
      <Link href={item.href} className="group flex h-full items-start justify-between gap-5 py-4 sm:py-5">
        <span className="block">
          {label ? <span className="mb-1 block text-sm text-blue-300">{label}</span> : null}
          <span className="block text-lg font-semibold transition-colors group-hover:text-blue-300">{item.title}</span>
          <span className="mt-1 hidden leading-relaxed text-neutral-400 sm:block">{item.description}</span>
        </span>
        <ArrowUpRight aria-hidden="true" size={20} className="mt-1 shrink-0 text-neutral-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-300" />
      </Link>
    </li>
  );
}
