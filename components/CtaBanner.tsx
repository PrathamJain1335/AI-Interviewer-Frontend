"use client";

import { useScrollReveal } from "@/lib/animations";

export default function CtaBanner() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 px-6 bg-accent-2 border-t-[3px] border-b-[3px] border-ink"
    >
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold uppercase mb-8">
          Stop guessing.
          <br />
          Start listening.
        </h2>
        <a
          href="#demo"
          className="btn-brutal inline-block bg-ink text-cream px-10 py-4 font-display text-lg font-bold uppercase"
        >
          Get a demo
        </a>
      </div>
    </section>
  );
}
