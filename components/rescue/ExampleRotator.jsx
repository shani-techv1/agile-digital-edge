"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

// All examples are in the page from the start and share one grid cell, so nothing shifts when
// they change. People who prefer reduced motion see the first one only change on request.
export default function ExampleRotator({ examples }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % examples.length), 4500);
    return () => clearInterval(timer);
  }, [playing, examples.length]);

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-gray-300">Examples of what you could tell us</p>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause examples" : "Play examples"}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-300 hover:text-white focus-visible:outline-2 focus-visible:outline-primary"
        >
          {playing ? <Pause aria-hidden="true" size={16} /> : <Play aria-hidden="true" size={16} />}
        </button>
      </div>
      <ul className="mt-2 grid">
        {examples.map((text, item) => (
          <li
            key={text}
            className={`col-start-1 row-start-1 text-balance text-2xl font-semibold leading-snug text-white transition-opacity duration-500 motion-reduce:transition-none ${item === index ? "opacity-100" : "opacity-0"}`}
          >
            “{text}”
          </li>
        ))}
      </ul>
    </div>
  );
}
