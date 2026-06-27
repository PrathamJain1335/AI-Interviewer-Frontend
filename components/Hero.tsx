"use client";

import TranscriptCard from "./TranscriptCard";
import { useScrollReveal } from "@/lib/animations";

export default function Hero() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="pt-24 pb-16 md:pt-32 md:pb-24 px-6">
      <div className="mx-auto max-w-7xl flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
        <div className="flex-1 max-w-2xl">
          <span className="inline-block font-mono text-xs font-medium uppercase tracking-wider border-[3px] border-ink px-3 py-1 rounded-full mb-8">
            AI Interviews · Built for Hiring
          </span>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold uppercase leading-[1.05] mb-6">
            Ask one question.
            <br />
            Get the real answer.
          </h1>

          <p className="font-body text-lg md:text-xl text-ink/80 max-w-xl mb-10 leading-relaxed">
            intervue.io runs the follow-up your panel forgets to ask — then hands
            you a transcript you can actually defend.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#demo"
              className="btn-brutal bg-accent-1 text-ink px-8 py-4 font-display text-base font-bold uppercase text-center"
            >
              Start a demo interview
            </a>
            <a
              href="#transcript"
              className="btn-brutal bg-bg px-8 py-4 font-display text-base font-bold uppercase text-center"
            >
              See a sample transcript
            </a>
          </div>
        </div>

        <div className="flex-1 w-full lg:w-auto lg:pt-8">
          <TranscriptCard />
        </div>
      </div>
    </section>
  );
}
