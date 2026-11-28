import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Mail,
  MessageSquare,
} from "lucide-react";
import { SiInstagram } from "@icons-pack/react-simple-icons";

const WORK_PRINCIPLES = [
  "Clear and straightforward communication",
  "Remote-friendly collaboration",
  "Flexible project-based work",
  "Organized code and project handover",
];

const CHANNELS = [
  {
    label: "Email",
    value: "zohaib.zikar752@gmail.com",
    href: "mailto:zohaib.zikar752@gmail.com",
    icon: Mail,
    external: true,
  },
  {
    label: "GitHub Profile",
    value: "Zohaib-752",
    href: "https://github.com/Zohaib-752",
    icon: Code2,
    external: true,
  },
  {
    label: "Instagram Profile",
    value: "devoxcode",
    href: "https://instagram.com/devoxcode",
    icon: SiInstagram,
    external: true,
  },
  {
    label: "WhatsApp",
    value: "",
    href: "",
    icon: MessageSquare,
    external: true,
  },
];

export default function ContactSection() {
  const activeChannels = CHANNELS.filter(
    (channel) => channel.value.trim() && channel.href.trim(),
  );

  return (
    <section
      id="contact"
      className="w-full py-12 lg:py-16 border-t border-white/10"
    >
      <div className="bg-surface-low p-6 md:p-10 border border-white/10 rounded-sm">
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-8 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 bg-primary-container shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] font-bold text-primary-container uppercase tracking-[0.12em]">
              04. Get In Touch
            </span>
          </div>

          <span className="font-mono text-[11px] text-on-surface uppercase tracking-wider">
            Open to Freelance Projects
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-on-surface uppercase tracking-tight leading-[1.06] text-balance">
              Have a project in mind?{" "}
              <span className="text-primary-container block sm:inline">
                Let's talk.
              </span>
            </h2>

            <p className="font-sans text-base sm:text-lg text-secondary max-w-xl leading-relaxed">
              Looking for someone to build your website or help with a web
              application? Feel free to reach out to discuss your idea, project
              requirements, or how I can help bring it to life.
            </p>

            <div className="pt-3 space-y-2.5">
              <span className="font-mono text-[10px] font-bold text-outline uppercase tracking-[0.12em] block">
                How I Work
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-[11px] text-on-surface-variant">
                {WORK_PRINCIPLES.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 bg-surface-card p-3 border border-white/10 rounded-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary-container shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Channels */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-between h-full">
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[10px] font-bold text-outline uppercase tracking-[0.12em]">
                Contact & Profiles
              </span>

              {activeChannels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="group p-4 bg-surface-card hover:bg-surface-high border border-white/10 hover:border-primary-container/50 rounded-sm transition-colors flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className="w-5 h-5 text-primary-container shrink-0" />
                      <div className="flex flex-col min-w-0">
                        <span className="font-mono text-[11px] uppercase text-on-surface tracking-wider">
                          {channel.label}
                        </span>
                        <span className="font-mono text-xs text-on-surface-variant truncate">
                          {channel.value}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-on-surface-variant group-hover:text-primary-container transition-colors shrink-0" />
                  </a>
                );
              })}

              {activeChannels.length === 0 && (
                <div className="p-4 bg-surface-card border border-white/10 rounded-sm">
                  <span className="font-mono text-xs text-on-surface-variant">
                    Contact links coming soon.
                  </span>
                </div>
              )}
            </div>

            <div className="p-3.5 bg-surface-lowest flex items-center gap-2.5 border border-white/10 rounded-sm">
              <span
                className="w-2 h-2 bg-primary-container shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] text-on-surface-variant">
                Based in Pakistan · Working remotely with clients worldwide
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
