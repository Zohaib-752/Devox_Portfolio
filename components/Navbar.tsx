"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-surface/90 backdrop-blur-md border-b border-white/10">
      <div className="h-20 max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-semibold text-on-surface uppercase tracking-tight whitespace-nowrap shrink-0 hover:text-primary transition-colors group/logo"
        >
          Dev
          <span className="text-primary group-hover/logo:text-white transition-colors">
            ox
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-primary-container"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + Mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center px-4 py-2 bg-primary-container hover:bg-primary text-on-primary font-mono text-[11px] font-semibold uppercase tracking-[0.06em] rounded-sm transition-colors whitespace-nowrap shrink-0"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-white/15 bg-surface-low text-on-surface hover:text-primary hover:border-primary-container transition-colors rounded-sm"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-lowest/98 backdrop-blur-xl border-b border-white/10 px-5 py-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-base uppercase tracking-wider text-on-surface hover:text-primary py-3.5 border-b border-white/10 last:border-b-0 flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-xs text-outline tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>
          <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-on-surface-variant">
            <span className="font-mono text-[11px] uppercase tracking-wider">
              Pakistan · PKT (UTC+5)
            </span>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="px-4 py-2 bg-primary-container text-on-primary font-mono text-[11px] font-semibold uppercase tracking-wider rounded-sm"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
