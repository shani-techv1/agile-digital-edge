"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const ACCENT = "#4C8DF0";
const HEADLINE = (
  <>
    Building
    <br className="ade-hero-br-mobile" /> digital
    <br />
    experiences
    <br className="ade-hero-br-mobile" /> that{" "}
    <br className="ade-hero-br-desktop" />
    give
    <br className="ade-hero-br-mobile" /> you an <span style={{ color: ACCENT }}>edge</span>
  </>
);
const HEADLINE_OUTLINE = (
  <>
    Building
    <br className="ade-hero-br-mobile" /> digital
    <br />
    experiences
    <br className="ade-hero-br-mobile" /> that{" "}
    <br className="ade-hero-br-desktop" />
    give
    <br className="ade-hero-br-mobile" /> you an edge
  </>
);

export default function Hero() {
  const [pos, setPos] = useState(30);
  const touchedRef = useRef(false);
  const rafRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let start;
    const step = (t) => {
      if (touchedRef.current) return;
      start = start || t;
      const k = Math.min((t - start) / 1800, 1);
      setPos(96 - 66 * (1 - Math.pow(1 - k, 3)));
      if (k < 1) rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const rest = 100 - pos;

  const onSlide = (event) => {
    touchedRef.current = true;
    setPos(Number(event.target.value));
  };

  return (
    <section className="ade-hero" aria-labelledby="hero-heading">
      <div className="ade-hero-main">
        <div className="ade-hero-stage">
          <h1
            id="hero-heading"
            className="ade-hero-title"
            style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
          >
            {HEADLINE}
          </h1>
          <div
            className="ade-hero-idea"
            aria-hidden="true"
            style={{ clipPath: `inset(0 ${rest}% 0 0)` }}
          >
            <div className="ade-hero-title">{HEADLINE_OUTLINE}</div>
          </div>
          <input
            className="ade-hero-range"
            type="range"
            min="0"
            max="100"
            value={pos}
            onChange={onSlide}
            onInput={onSlide}
            aria-label="Drag the edge to turn an idea into a product"
            style={{ touchAction: "pan-y" }}
          />
          <div
            className="ade-hero-edge"
            aria-hidden="true"
            style={{
              left: `${pos}%`,
              background: `linear-gradient(transparent, ${ACCENT} 15%, #fff 50%, ${ACCENT} 85%, transparent)`,
              boxShadow: `0 0 28px 4px ${ACCENT}`,
            }}
          >
            <span className="ade-hero-handle">↔</span>
          </div>
        </div>

        <div className="ade-hero-labels">
          <span>Your idea</span>
          <span>Your product</span>
        </div>

        <p className="ade-hero-copy">We turn ideas into products that convert.</p>

        <div className="ade-hero-ctas">
          <Link href="/contact" className="ade-hero-cta ade-hero-cta-primary">
            Contact us
          </Link>
          <Link href="/about" className="ade-hero-cta ade-hero-cta-secondary">
            About Agile
          </Link>
        </div>

        <div className="ade-hero-bands">
          <div className="ade-hero-band ade-hero-band-outline" aria-hidden="true">
            <div className="ade-hero-run ade-hero-run-reverse">
              <span>Design ✦ Build ✦ Launch ✦ Grow ✦ Design ✦ Build ✦ Launch ✦ Grow ✦ Design ✦ Build ✦ Launch ✦ Grow ✦</span>
              <span>Design ✦ Build ✦ Launch ✦ Grow ✦ Design ✦ Build ✦ Launch ✦ Grow ✦ Design ✦ Build ✦ Launch ✦ Grow ✦</span>
            </div>
          </div>
          <div className="ade-hero-band ade-hero-band-fill">
            <div className="ade-hero-run">
              <span>Ideas into products ✦ Digital experiences ✦ Give you an edge ✦ Ideas into products ✦ Digital experiences ✦ Give you an edge ✦</span>
              <span aria-hidden="true">Ideas into products ✦ Digital experiences ✦ Give you an edge ✦ Ideas into products ✦ Digital experiences ✦ Give you an edge ✦</span>
            </div>
          </div>
        </div>
      </div>
      <Link href="/contact" className="ade-hero-help">
        <span className="ade-hero-help-dot" aria-hidden="true" />
        Need help with a project?
      </Link>
    </section>
  );
}
