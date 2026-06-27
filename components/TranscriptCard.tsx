"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/animations";

const LINES = [
  {
    type: "ai" as const,
    text: "You mentioned deduplicating retries with an idempotency key.",
  },
  {
    type: "candidate" as const,
    text: "Right, tied to the original request id.",
  },
  {
    type: "ai-typing" as const,
    text: "What happens if two retries arrive out of order",
  },
];

export default function TranscriptCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [typedText, setTypedText] = useState("");
  const [showCursor, setShowCursor] = useState(false);
  const [animationDone, setAnimationDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setVisibleLines([0, 1, 2]);
      setTypedText(LINES[2].text);
      setShowCursor(true);
      setAnimationDone(true);
      return;
    }

    const tl = gsap.timeline({ delay: 0.5 });

    tl.call(() => setVisibleLines([0]));
    tl.to({}, { duration: 0.6 });
    tl.call(() => setVisibleLines([0, 1]));
    tl.to({}, { duration: 0.5 });
    tl.call(() => {
      setVisibleLines([0, 1, 2]);
      setShowCursor(true);
    });

    const fullText = LINES[2].text;
    let charIndex = 0;

    tl.to({}, { duration: 0.3 });

    for (let i = 0; i < fullText.length; i++) {
      tl.call(
        () => {
          charIndex++;
          setTypedText(fullText.slice(0, charIndex));
        },
        [],
        `>+${0.03 + Math.random() * 0.03}`
      );
    }

    tl.call(() => setAnimationDone(true));

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="card-brutal bg-bg w-full max-w-lg"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b-[3px] border-ink bg-cream">
        <span className="font-display text-sm font-bold uppercase tracking-wide">
          Maya — Senior Eng Panel
        </span>
        <span className="font-mono text-xs tracking-wider">04:12</span>
      </div>

      <div className="p-4 space-y-3 min-h-[160px]">
        {visibleLines.includes(0) && (
          <div className="flex justify-start">
            <span className="inline-block bg-accent-2 border-[3px] border-ink px-3 py-2 text-sm font-body max-w-[90%]">
              {LINES[0].text}
            </span>
          </div>
        )}

        {visibleLines.includes(1) && (
          <div className="flex justify-end">
            <span className="inline-block bg-cream border-[3px] border-ink px-3 py-2 text-sm font-body max-w-[90%]">
              {LINES[1].text}
            </span>
          </div>
        )}

        {visibleLines.includes(2) && (
          <div className="flex justify-start">
            <span className="inline-block bg-accent-2 border-[3px] border-ink px-3 py-2 text-sm font-body max-w-[90%]">
              {animationDone ? LINES[2].text : typedText}
              {showCursor && (
                <span
                  className="cursor-blink inline-block w-2 h-4 bg-ink ml-0.5 align-text-bottom"
                  aria-hidden="true"
                />
              )}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
