"use client";

import { useScrollReveal } from "@/lib/animations";

const PERSONAS: {
  name: string;
  desc: string;
  tag: string;
  color: string;
  badge: string | null;
  featured?: boolean;
}[] = [
  {
    name: "The strict tech lead",
    desc: "Pushes past the first answer. Asks the 'why' twice.",
    tag: "senior technical roles",
    color: "bg-accent-1",
    badge: null,
  },
  {
    name: "The structured panel",
    desc: "Same order, same depth, every single candidate.",
    tag: "most consistent scoring",
    color: "bg-accent-2",
    badge: "MOST USED",
    featured: true,
  },
  {
    name: "The warm screener",
    desc: "Calms nerves first. Built for round one.",
    tag: "first-round screens",
    color: "bg-accent-3",
    badge: null,
  },
];

export default function Personas() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="personas"
      className="py-16 md:py-24 px-6 border-t-[3px] border-ink"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mb-12 md:mb-16">
          Personas
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PERSONAS.map((persona) => (
            <div
              key={persona.name}
              className={`persona-card ${persona.color} p-6 md:p-8 relative ${persona.featured ? "md:scale-105 md:shadow-[8px_8px_0_var(--ink)]" : ""}`}
            >
              {persona.badge && (
                <span className="absolute top-4 right-4 font-mono text-[10px] font-medium uppercase tracking-wider border-[3px] border-ink bg-bg px-2 py-0.5 rounded-full">
                  {persona.badge}
                </span>
              )}
              <h3 className="font-display text-xl md:text-2xl font-bold uppercase mb-3 pr-20">
                {persona.name}
              </h3>
              <p className="font-body text-base text-ink/90 leading-relaxed mb-6">
                &ldquo;{persona.desc}&rdquo;
              </p>
              <span className="inline-block font-mono text-xs uppercase tracking-wider border-[3px] border-ink px-3 py-1 rounded-full bg-bg/50">
                {persona.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
