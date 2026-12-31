"use client";

import Link from "next/link";
import { useEffect } from "react";
import { company } from "../../data/company";

export default function PageError({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-black px-6 pb-24 pt-36 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold md:text-6xl">This page could not load</h1>
        <p className="mt-6 text-lg text-neutral-300">
          Something went wrong on our side. Please try again, or email{" "}
          <a href={`mailto:${company.email}`} className="text-white underline underline-offset-4">
            {company.email}
          </a>
          .
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button type="button" onClick={() => retry()} className="rounded-full bg-white px-6 py-3 font-semibold text-black">
            Try again
          </button>
          <Link href="/" className="rounded-full border border-white/30 px-6 py-3 font-semibold">
            Go to the homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
