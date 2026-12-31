"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { categoryIcon } from "../services/category-icons";

const STEP = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

// Categories on the left, the chosen category's services on the right. Every category stays in the
// page so the panel keeps one height and search engines can read all the links.
export default function ServicesMenu({ groups, onNavigate }) {
  const pathname = usePathname();
  const current = Math.max(0, groups.findIndex((group) => group.items.some((item) => item.href === pathname)));
  const [active, setActive] = useState(current);
  const tabs = useRef([]);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // The short wait lets the pointer cross other categories on its way to the services.
  const hover = (index) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(index), 120);
  };
  const choose = (index) => {
    clearTimeout(timer.current);
    setActive(index);
  };
  const onKeyDown = (event) => {
    const step = STEP[event.key];
    if (!step) return;
    event.preventDefault();
    const index = (active + step + groups.length) % groups.length;
    choose(index);
    tabs.current[index]?.focus();
  };

  return (
    <>
      <div className="grid grid-cols-[16rem_minmax(0,1fr)]">
        <div role="tablist" aria-label="Service categories" aria-orientation="vertical" onKeyDown={onKeyDown} className="border-r border-white/10 bg-white/[0.03] p-3">
          {groups.map((group, index) => {
            const Icon = categoryIcon(group.title);
            const selected = index === active;
            return (
              <button
                key={group.title}
                ref={(element) => { tabs.current[index] = element; }}
                type="button"
                role="tab"
                id={`services-tab-${index}`}
                aria-controls={`services-panel-${index}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onMouseEnter={() => hover(index)}
                onMouseLeave={() => clearTimeout(timer.current)}
                onClick={() => choose(index)}
                className={`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary ${selected ? "bg-primary/20 text-white" : "text-neutral-300 hover:text-white"}`}
              >
                <Icon aria-hidden="true" size={18} className={selected ? "text-blue-300" : "text-neutral-400"} />
                {group.title}
                <ChevronRight aria-hidden="true" size={16} className={`ml-auto text-blue-300 ${selected ? "" : "opacity-0"}`} />
              </button>
            );
          })}
        </div>

        <div className="grid p-4">
          {groups.map((group, index) => (
            <div
              key={group.title}
              role="tabpanel"
              id={`services-panel-${index}`}
              aria-labelledby={`services-tab-${index}`}
              className={`col-start-1 row-start-1 grid content-start gap-1 lg:grid-cols-2 ${index === active ? "" : "invisible"}`}
            >
              {group.items.map((item) => (
                <MenuItem key={item.href} item={item} onNavigate={onNavigate} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-6 border-t border-white/10 bg-white/[0.03] px-6 py-3 text-sm">
        <Link href="/services" onClick={onNavigate} className="group/all inline-flex min-h-10 items-center gap-2 font-semibold text-white hover:text-blue-300">
          See all services
          <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover/all:translate-x-1" />
        </Link>
        <p className="text-neutral-300">
          Not sure what you need?{" "}
          <Link href="/contact" onClick={onNavigate} className="font-semibold text-blue-300 underline underline-offset-4 hover:text-white">Ask our team</Link>
        </p>
      </div>
    </>
  );
}

export function MenuItem({ item, onNavigate }) {
  const here = usePathname() === item.href;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={here ? "page" : undefined}
      className={`group/item block rounded-xl px-4 py-3 transition-colors hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-primary ${here ? "bg-white/[0.07]" : ""}`}
    >
      <span className={`block text-sm font-semibold group-hover/item:text-blue-300 ${here ? "text-blue-300" : "text-white"}`}>{item.name}</span>
      {item.description ? <span className="mt-1 block text-[13px] leading-snug text-neutral-400">{item.description}</span> : null}
    </Link>
  );
}
