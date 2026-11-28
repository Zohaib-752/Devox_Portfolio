import { ArrowDown, ArrowRight } from "lucide-react";

const STACK_METRICS = [
  { label: "Core Ecosystem", value: "React · Laravel", accent: false },
  { label: "CMS & Content", value: "WordPress · ACF", accent: false },
  { label: "API & Database", value: "REST · MySQL", accent: true },
  { label: "Frontend Styling", value: "Tailwind CSS", accent: false },
];

export default function Hero() {
  return (
    <section id="top" className="relative w-full pb-12 pt-6 lg:pt-8">
      {/* Status & Location Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-8 border-b border-white/10">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
          <span
            className="w-1.5 h-1.5 bg-primary-container shrink-0"
            aria-hidden="true"
          />
          <span>Web Developer</span>
          <span className="text-outline-variant" aria-hidden="true">
            /
          </span>
          <span>Pakistan · Remote</span>
        </div>

        <div className="font-mono text-[10px] text-outline uppercase tracking-[0.12em] flex items-center gap-2 shrink-0">
          <span>Availability</span>
          <span
            className="w-1.5 h-1.5 bg-primary-container shrink-0"
            aria-hidden="true"
          />
          <span className="text-primary-container font-medium">
            Open to Projects
          </span>
        </div>
      </div>

      {/* Hero Title & Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-12">
        <div className="lg:col-span-8">
          <h1 className="font-display text-[40px] leading-[1.08] sm:text-5xl lg:text-[68px] lg:leading-[1.05] font-bold text-on-surface tracking-[-0.035em] uppercase max-w-4xl text-balance">
            I build websites and web apps that{" "}
            <span className="text-primary-container">look good</span> and work
            the way they should.
          </h1>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between pt-2">
          <div className="font-mono text-[10px] font-bold text-outline uppercase tracking-[0.12em] mb-3 flex items-center justify-between">
            <span>01. Developer Profile</span>
            <span>DEVOX</span>
          </div>

          <p className="font-sans text-base lg:text-[17px] leading-relaxed text-secondary mb-6">
            Web developer working with React, Laravel, and WordPress to build
            websites and web applications. I focus on responsive layouts,
            practical functionality, and clean, organized code.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-container hover:bg-primary text-on-primary font-mono text-[11px] font-semibold uppercase tracking-[0.06em] rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Selected Work</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface-card hover:bg-surface-high text-on-surface font-mono text-[11px] font-medium uppercase tracking-[0.06em] rounded-sm border border-white/10 hover:border-white/20 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Let's Talk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Technical Stack Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-surface-lowest p-2 border border-white/10 rounded-sm">
        {STACK_METRICS.map((item) => (
          <div
            key={item.label}
            className="flex flex-col p-3.5 bg-surface-low border border-white/5 rounded-sm"
          >
            <span className="font-mono text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.1em]">
              {item.label}
            </span>
            <span
              className={`font-display text-lg sm:text-[21px] font-medium mt-1 tracking-tight ${
                item.accent ? "text-primary-container" : "text-on-surface"
              }`}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
