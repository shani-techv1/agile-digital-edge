"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { Menu, X, ChevronDown } from "lucide-react";
import ServicesMenu, { MenuItem } from "./header/ServicesMenu";
// import { menuProducts } from "../data/products";

export default function Header({ hubs, serviceGroups }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState(null);
  const pathname = usePathname();
  const menuRef = useRef(null);
  const linksRef = useRef([]);
  const [openMenu, setOpenMenu] = useState(null);
  const closeTimer = useRef(null);

  const showMenu = (name) => {
    clearTimeout(closeTimer.current);
    setOpenMenu(name);
  };
  const hideMenu = () => {
    clearTimeout(closeTimer.current);
    setOpenMenu(null);
  };
  // The short wait forgives a pointer that slips off the menu for a moment.
  const hideMenuSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 180);
  };

  const navLinks = [
    { name: "Home", href: "/" },
    {
      name: "Services",
      href: "/services",
      groups: serviceGroups,
      dropdown: serviceGroups.flatMap((group) => group.items),
    },
    // agile@products — hidden from the top menu for now
    // {
    //   name: "agile@products",
    //   href: "/products",
    //   overviewLabel: "All products",
    //   dropdown: menuProducts().map((product) => ({
    //     name: product.name,
    //     href: `/products/${product.slug}`,
    //   })),
    // },
    { name: "AI Project Rescue", href: "/ai-project-rescue", wideOnly: true },
    {
      name: "Packages",
      href: null,
      dropdown: [
        { name: "Web Design Packages", href: "/web-packages", description: "Design, hosting and maintenance hours" },
        { name: "SEO Packages", href: "/seo-packages", description: "Monthly SEO plans with listed prices" },
        { name: "PPC Packages", href: "/ppc-packages", description: "Paid search with set monthly fees" },
        { name: "SMO Packages", href: "/smo-packages", description: "Monthly social media plans" },
      ],
    },
    {
      name: "Resources",
      href: null,
      dropdown: [
        ...(hubs?.solutions ? [{ name: "Solutions", href: "/solutions" }] : []),
        ...(hubs?.industries ? [{ name: "Industries", href: "/industries" }] : []),
        { name: "Case Studies", href: "/case-studies", description: "Projects we have worked on" },
        { name: "Free Ecommerce Audit", href: "/free-ecommerce-audit", description: "Ask us to review your online store" },
        { name: "Refer and Earn", href: "/refer-and-earn", description: "Get a reward when you send us a new client" },
        { name: "Careers", href: "/careers", description: "Work with our team" },
        { name: "Blog", href: "https://blog.agiledigitaledge.com", description: "Guides and articles from our team" },
      ],
    },
    { name: "About", href: "/about" },
    { name: "Why Agile", href: "/why-agile" },
    { name: "Work", href: "/work" },
    { name: "Contact", href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (event) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openMenu]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      gsap.to(menuRef.current, {
        x: 0,
        duration: 0.5,
        ease: "power3.out",
        display: "flex",
      });
      gsap.fromTo(
        linksRef.current,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.2,
        }
      );
    } else {
      gsap.to(menuRef.current, {
        x: "100%",
        duration: 0.5,
        ease: "power3.in",
        display: "none",
      });
      // Reset active dropdown when menu closes
      setTimeout(() => setActiveMobileDropdown(null), 500);
    }
  }, [isOpen]);

  const toggleMobileDropdown = (name) => {
    setActiveMobileDropdown(activeMobileDropdown === name ? null : name);
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-dark-blue/80 backdrop-blur-md shadow-lg py-4" : "bg-transparent py-5 md:py-6"
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center relative z-50">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-tight text-white group">
          <Image src="/logo/logo.webp" alt="Agile Digital Edge" width={144} height={76} className="h-auto w-[92px] md:w-36" priority />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex w-max items-center gap-x-5 xl:gap-x-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className={`group shrink-0 ${link.groups ? "" : "relative"} ${link.wideOnly ? "hidden xl:block" : ""}`}
              {...(link.dropdown && {
                onMouseEnter: () => showMenu(link.name),
                onMouseLeave: hideMenuSoon,
                onFocus: (event) => {
                  if (event.target.matches(":focus-visible")) showMenu(link.name);
                },
                onBlur: (event) => {
                  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) hideMenu();
                },
              })}
            >
              {link.href ? (
                <Link
                  href={link.href}
                  onClick={hideMenu}
                  className={`relative whitespace-nowrap text-sm font-medium tracking-wide hover:text-primary transition-colors duration-300 flex items-center gap-1 ${pathname === link.href || (link.href !== "/" && pathname.startsWith(`${link.href}/`)) ? "text-primary" : "text-gray-300"
                    }`}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown aria-hidden="true" size={14} className={`transition-transform duration-300 ${openMenu === link.name ? "rotate-180" : ""}`} />}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent-green transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ) : (
                <button
                  type="button"
                  aria-expanded={openMenu === link.name}
                  onClick={() => showMenu(link.name)}
                  className="relative whitespace-nowrap text-sm font-medium tracking-wide hover:text-primary transition-colors duration-300 flex items-center gap-1 text-gray-300 cursor-pointer"
                >
                  {link.name}
                  <ChevronDown aria-hidden="true" size={14} className={`transition-transform duration-300 ${openMenu === link.name ? "rotate-180" : ""}`} />
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent-green transition-all duration-300 group-hover:w-full"></span>
                </button>
              )}

              {/* Opens on hover, click and keyboard focus. Escape or choosing a page closes it. */}
              {link.dropdown && (
                <div
                  className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50 transition-all duration-200 motion-reduce:transition-none ${openMenu === link.name ? "visible opacity-100" : "invisible -translate-y-1 opacity-0"} ${link.groups ? "w-[min(1040px,94vw)]" : "w-80"}`}
                >
                  <div className="max-h-[calc(100svh-7rem)] overflow-y-auto rounded-2xl border border-white/15 bg-neutral-950 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
                    {link.groups ? (
                      <ServicesMenu key={pathname} groups={link.groups} onNavigate={hideMenu} />
                    ) : (
                      <div className="grid gap-1 p-2">
                        {link.dropdown.map((item) => (
                          <MenuItem key={item.href} item={item} onNavigate={hideMenu} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Let's Talk Button */}
        <Link
          href="/contact"
          className="hidden lg:inline-flex px-6 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary hover:text-white transition-all duration-300 transform hover:scale-105"
        >
          Let&apos;s Talk
        </Link>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden flex h-12 w-12 items-center justify-center rounded-full border border-[#384152] bg-black text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        ref={menuRef}
        className="fixed inset-0 bg-dark-blue z-40 hidden flex-col justify-center items-center h-screen w-screen"
        style={{ transform: "translateX(100%)" }}
      >
        <nav className="flex flex-col space-y-6 text-center max-h-[80vh] overflow-y-auto px-4">
          {navLinks.map((link, index) => (
            <div key={link.name} className="flex flex-col items-center w-full">
              {link.href && !link.dropdown ? (
                // Regular links without dropdowns
                <Link
                  href={link.href}
                  ref={(el) => (linksRef.current[index] = el)}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-bold text-white hover:text-primary transition-colors mb-2"
                >
                  {link.name}
                </Link>
              ) : (
                // Items with Dropdowns (can be actual links or just headers)
                <div className="flex flex-col items-center w-full">
                  <button
                    type="button"
                    aria-expanded={activeMobileDropdown === link.name}
                    ref={(el) => (linksRef.current[index] = el)}
                    onClick={() => toggleMobileDropdown(link.name)}
                    className="text-2xl font-bold text-white hover:text-primary transition-colors mb-2 cursor-pointer flex items-center gap-2"
                  >
                    {link.name}
                    {link.dropdown && (
                      <ChevronDown size={20} className={`transition-transform duration-300 ${activeMobileDropdown === link.name ? 'rotate-180' : ''}`} />
                    )}
                  </button>
                </div>
              )}

              {/* Dropdown Items */}
              {link.dropdown && (
                <div
                  className={`flex flex-col space-y-3 overflow-hidden transition-all duration-300 ease-in-out ${activeMobileDropdown === link.name ? 'max-h-[2400px] opacity-100 mt-2 mb-4' : 'max-h-0 opacity-0 invisible'
                    }`}
                >
                  {/* Provide direct link to category page if category has an href */}
                  {link.href && link.dropdown && activeMobileDropdown === link.name && (
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-lg text-primary font-semibold hover:text-white transition-colors"
                    >
                      {link.overviewLabel || "Overview"}
                    </Link>
                  )}
                  {(link.groups || [{ items: link.dropdown }]).map((group) => (
                    <div key={group.title || link.name} className="flex flex-col space-y-3">
                      {group.title && <p className="pt-4 text-sm font-bold text-blue-300">{group.title}</p>}
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="text-lg text-gray-300 hover:text-white transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
