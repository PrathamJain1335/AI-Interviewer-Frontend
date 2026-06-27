"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/animations";

const STEPS = [
  {
    num: "01",
    title: "SET THE PERSONA",
    desc: "Pick a tone — strict, structured, or warm. Same rubric underneath, different conversation.",
    hoverColor: "var(--accent-1)",
  },
  {
    num: "02",
    title: "CANDIDATE TALKS, AI LISTENS",
    desc: "Every vague answer gets a real follow-up, not a script.",
    hoverColor: "var(--accent-2)",
  },
  {
    num: "03",
    title: "YOU GET THE RECEIPT",
    desc: "Full transcript, scored against your rubric, linked line by line.",
    hoverColor: "var(--accent-3)",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    gsap.set(cards, { opacity: 0, y: 50, scale: 0.95 });

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 75%",
      once: true,
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          ease: "back.out(1.4)",
          stagger: 0.12,
        });
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="py-16 md:py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mb-12 md:mb-16">
          How it works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="card-brutal bg-bg p-6 md:p-8 transition-all duration-300 ease-out group cursor-default"
              style={{
                // @ts-expect-error CSS custom property
                "--hover-accent": step.hoverColor,
              }}
              onMouseEnter={(e) => {
                if (prefersReducedMotion()) return;
                const el = e.currentTarget;
                gsap.to(el, {
                  backgroundColor: step.hoverColor,
                  y: -4,
                  duration: 0.25,
                  ease: "power2.out",
                });
                const numEl = el.querySelector(".step-num");
                if (numEl) {
                  gsap.to(numEl, {
                    color: "var(--ink)",
                    opacity: 1,
                    scale: 1.1,
                    duration: 0.25,
                  });
                }
              }}
              onMouseLeave={(e) => {
                if (prefersReducedMotion()) return;
                const el = e.currentTarget;
                gsap.to(el, {
                  backgroundColor: "var(--bg)",
                  y: 0,
                  duration: 0.3,
                  ease: "power2.out",
                });
                const numEl = el.querySelector(".step-num");
                if (numEl) {
                  gsap.to(numEl, {
                    color: "var(--ink-ghost)",
                    opacity: 1,
                    scale: 1,
                    duration: 0.3,
                  });
                }
              }}
            >
              <span className="step-num font-mono text-5xl md:text-6xl font-bold text-ink-ghost block mb-4 transition-transform origin-left">
                {step.num}
              </span>
              <h3 className="font-display text-lg font-bold uppercase mb-3">
                {step.title}
              </h3>
              <p className="font-body text-base text-ink-muted leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
