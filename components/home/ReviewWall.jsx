"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play, Quote } from "lucide-react";
import styles from "./ReviewWall.module.css";

const MOVING_FROM = 9; // Fewer reviews than this fit on screen, so they stay still.
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const control = `inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 font-semibold text-white transition-colors hover:border-white ${focusRing}`;
const AVATARS = ["bg-blue-700", "bg-emerald-700", "bg-violet-700", "bg-rose-700", "bg-cyan-800"];

export default function ReviewWall({ reviews }) {
  const [service, setService] = useState("");
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);

  const services = [...new Set(reviews.map((review) => review.service).filter(Boolean))];
  const shown = service ? reviews.filter((review) => review.service === service) : reviews;
  const long = shown.length >= MOVING_FROM;
  const moving = long && !open;

  return (
    <>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-balance text-4xl font-bold leading-tight text-white md:text-6xl">What our clients say</h2>
          <p className="mt-4 max-w-xl text-lg text-neutral-300">Reviews from the people we build websites, stores and apps for.</p>
        </div>
        {moving ? (
          <button type="button" onClick={() => setPaused(!paused)} className={`${control} ${styles.pause} self-start lg:self-auto`}>
            {paused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
            {paused ? "Play" : "Pause"}
          </button>
        ) : null}
      </div>

      {reviews.length >= MOVING_FROM && services.length > 1 ? (
        <div role="group" aria-label="Filter reviews by service" className="mt-8 flex flex-wrap gap-2">
          {["", ...services].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={service === name}
              onClick={() => setService(name)}
              className={`min-h-11 rounded-full px-5 font-medium transition-colors ${focusRing} ${
                service === name ? "bg-white text-black" : "bg-white/10 text-neutral-200 hover:bg-white/20"
              }`}
            >
              {name || "All"}
            </button>
          ))}
        </div>
      ) : null}

      <div className={`mt-10 ${moving ? styles.window : ""}`}>
        <div key={service} className={moving ? `${styles.track} ${paused ? styles.paused : ""}` : ""} style={{ "--count": shown.length }}>
          <Cards reviews={shown} />
          {/* A second copy makes the loop seamless. It is hidden from screen readers and the keyboard. */}
          {moving ? (
            <div className={styles.copy} aria-hidden="true" inert>
              <Cards reviews={shown} />
            </div>
          ) : null}
        </div>
      </div>

      {long ? (
        <div className="mt-8 text-center">
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={control}>
            {open ? "Show fewer reviews" : `Read all ${shown.length} reviews`}
          </button>
        </div>
      ) : null}
    </>
  );
}

function Cards({ reviews }) {
  return (
    <ul className="gap-5 md:columns-2 lg:columns-3">
      {reviews.map((review, index) => (
        <li key={index} className="break-inside-avoid pb-5">
          <figure className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] p-7 transition-colors duration-300 hover:border-primary/60">
            <div className="flex items-center justify-between gap-4">
              <Quote aria-hidden="true" className="h-7 w-7 fill-primary text-primary" />
              {review.service ? <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-neutral-200">{review.service}</span> : null}
            </div>
            <blockquote className="mt-5 text-lg leading-relaxed text-white">
              <p>{review.quote}</p>
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-4">
              <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-bold text-white ${AVATARS[index % AVATARS.length]}`}>
                {initials(review.name)}
              </span>
              <span>
                <span className="block font-semibold text-white">{review.name}</span>
                <span className="block text-sm text-neutral-300">{[review.role, review.company, review.country].filter(Boolean).join(", ")}</span>
              </span>
            </figcaption>
            {review.caseStudyHref ? (
              <Link href={review.caseStudyHref} className={`mt-5 inline-flex items-center gap-1 font-semibold text-primary hover:text-white ${focusRing}`}>
                Read the case study <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            ) : null}
          </figure>
        </li>
      ))}
    </ul>
  );
}

function initials(name) {
  const words = name.trim().split(/\s+/);
  return [words[0], words.length > 1 ? words.at(-1) : ""].map((word) => word.charAt(0).toUpperCase()).join("");
}
