"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/animations";

const ACCENT_COLORS = ["#FF5C39", "#FFD400", "#4DE5C0", "#FF5C39"];

const TRUST_ITEMS = [
  {
    title: "Bias-aware scoring",
    desc: "Never weighs accent, pace, or phrasing.",
  },
  {
    title: "Full transcript, every score",
    desc: "Click any rubric line, jump to the moment.",
  },
  {
    title: "Consent before question one",
    desc: "Candidates see and accept recording terms upfront.",
  },
  {
    title: "Export anything, anytime",
    desc: "Transcripts, scores, consent logs, on demand.",
  },
];

export default function Trust() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    gsap.set(cards, { opacity: 0, x: (i) => (i % 2 === 0 ? -40 : 40), scale: 0.95 });

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 70%",
      once: true,
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.45,
          ease: "back.out(1.2)",
          stagger: 0.1,
        });
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="trust"
      className="trust-section py-16 md:py-24 px-6 bg-[#111111] text-[#FDF6EC] border-t-[3px] border-[#111111]"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mb-12 md:mb-16 max-w-3xl">
          Built to survive an audit, not just a demo.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRUST_ITEMS.map((item, i) => (
            <div
              key={item.title}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="trust-card border-[3px] border-[#F3EDE1] bg-[#F3EDE1] text-[#111111] p-6 md:p-8 shadow-[6px_6px_0_#F3EDE1] cursor-default"
              onMouseEnter={(e) => {
                if (prefersReducedMotion()) return;
                const el = e.currentTarget;
                gsap.to(el, {
                  backgroundColor: ACCENT_COLORS[i],
                  borderColor: ACCENT_COLORS[i],
                  boxShadow: `8px 8px 0 ${ACCENT_COLORS[i]}`,
                  y: -4,
                  scale: 1.02,
                  duration: 0.3,
                  ease: "power2.out",
                });
              }}
              onMouseLeave={(e) => {
                if (prefersReducedMotion()) return;
                const el = e.currentTarget;
                gsap.to(el, {
                  backgroundColor: "#F3EDE1",
                  borderColor: "#F3EDE1",
                  boxShadow: "6px 6px 0 #F3EDE1",
                  y: 0,
                  scale: 1,
                  duration: 0.35,
                  ease: "power2.out",
                });
              }}
            >
              <h3 className="font-display text-lg font-bold uppercase mb-2">
                {item.title}
              </h3>
              <p className="font-body text-base text-[#111111]/80 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
