export default function Footer() {
  const links = [
    { label: "GitHub", href: "https://github.com/Zohaib-752", external: true },
    {
      label: "Email",
      href: "mailto:zohaib.zikar752@gmail.com",
      external: true,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/devoxcode/",
      external: true,
    },
    { label: "WhatsApp", href: "", external: true },
    { label: "Projects", href: "#work", external: false },
  ].filter((link) => link.href.trim());

  return (
    <footer className="w-full bg-surface-lowest mt-12 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">
          <div className="md:col-span-5 flex flex-col gap-2">
            <span className="font-display text-xl font-semibold text-on-surface uppercase tracking-tight">
              DEVOX
            </span>
            <p className="font-sans text-xs text-on-surface-variant max-w-sm leading-relaxed">
              Web developer building responsive websites and web applications
              with React, Laravel, and WordPress.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-1.5">
            <span className="font-mono text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.1em]">
              Location &amp; Availability
            </span>
            <span className="font-mono text-xs text-on-surface">
              Pakistan · PKT (UTC+5)
            </span>
            <span className="font-mono text-[11px] text-on-surface-variant">
              Open to remote projects worldwide
            </span>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2 md:items-end">
            <span className="font-mono text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.1em]">
              Explore &amp; Connect
            </span>
            <div className="flex flex-wrap gap-4">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="font-mono text-[11px] text-on-surface-variant hover:text-on-surface transition-colors underline underline-offset-4 decoration-outline-variant hover:decoration-primary-container"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-5 border-t border-white/10">
          <span className="font-mono text-[11px] text-on-surface-variant">
            © {new Date().getFullYear()} Devox. All rights reserved.
          </span>
          <span className="font-mono text-[10px] text-outline uppercase tracking-wider">
            React · Laravel · WordPress
          </span>
        </div>
      </div>
    </footer>
  );
}
