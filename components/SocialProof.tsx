"use client";

import { useScrollReveal } from "@/lib/animations";

const COMPANIES = ["NORTHBEAM", "FORGEWORKS", "CASCADE", "ATLAS HR", "ORBITAL"];

export default function SocialProof() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="py-12 md:py-16 px-6 border-t-[3px] border-b-[3px] border-ink">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-widest text-center mb-8">
          Trusted by hiring teams running 500+ interviews a month
        </p>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {COMPANIES.map((name) => (
            <div
              key={name}
              className="border-[3px] border-ink px-6 py-3 font-display text-sm font-bold uppercase tracking-wide bg-cream"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
