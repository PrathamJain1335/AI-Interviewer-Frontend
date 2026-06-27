"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { useStickyNav } from "@/lib/animations";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Personas", href: "#personas" },
  { label: "Trust", href: "#trust" },
  { label: "Pricing", href: "#pricing" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const navRef = useStickyNav<HTMLElement>();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    },
    [open]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 bg-bg border-b-0 transition-[border-color,box-shadow] duration-200 [&.nav-scrolled]:border-b-[3px] [&.nav-scrolled]:border-ink [&.nav-scrolled]:shadow-[0_3px_0_var(--ink)]"
      >
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between h-16">
          <a
            href="#"
            className="font-display text-2xl font-bold tracking-tight"
          >
            intervue.io
          </a>

          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-sm font-medium hover:underline underline-offset-4 decoration-2"
              >
                {link.label}
              </a>
            ))}
            <ThemeToggle />
            <a
              href="#demo"
              className="btn-brutal bg-accent-1 text-ink px-5 py-2 font-display text-sm font-bold uppercase"
            >
              Get a demo
            </a>
          </div>

          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setOpen(true)}
              className="btn-brutal bg-bg px-4 py-2 font-display text-sm font-bold uppercase"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5 inline mr-1" aria-hidden="true" />
              MENU
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div
          className="fixed inset-0 z-[100] bg-bg flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="flex items-center justify-between px-6 h-16 border-b-[3px] border-ink">
            <span className="font-display text-2xl font-bold tracking-tight">
              intervue.io
            </span>
            <button
              onClick={() => setOpen(false)}
              className="btn-brutal bg-bg px-4 py-2 font-display text-sm font-bold uppercase"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5 inline mr-1" aria-hidden="true" />
              CLOSE
            </button>
          </div>
          <div className="flex flex-col items-center justify-center flex-1 gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl font-bold uppercase hover:underline underline-offset-4 decoration-[3px]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#demo"
              onClick={() => setOpen(false)}
              className="btn-brutal bg-accent-1 text-ink px-8 py-3 font-display text-lg font-bold uppercase mt-4"
            >
              Get a demo
            </a>
          </div>
        </div>
      )}
    </>
  );
}
