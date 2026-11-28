const SERVICES = [
  {
    num: "01",
    title: "Website Development",
    description:
      "Building responsive websites from scratch using modern web technologies. I can turn design references or ideas into functional websites with layouts that work across desktop, tablet, and mobile.",
    scope: "Custom Websites",
  },
  {
    num: "02",
    title: "React Frontend Development",
    description:
      "Creating interactive user interfaces, reusable components, dynamic pages, and frontend features using React. Focused on clean layouts, smooth interactions, and responsive design.",
    scope: "React & UI",
  },
  {
    num: "03",
    title: "Laravel Backend Development",
    description:
      "Developing backend functionality, REST APIs, database operations, authentication, admin panels, and application logic using Laravel and MySQL.",
    scope: "Backend & APIs",
  },
  {
    num: "04",
    title: "WordPress Development",
    description:
      "Building and customizing WordPress websites with Elementor, custom post types, Advanced Custom Fields, and tailored content structures to make websites easier to manage.",
    scope: "WordPress & ACF",
  },
  {
    num: "05",
    title: "E-commerce Development",
    description:
      "Creating online stores using WooCommerce or React, with product pages, category browsing, shopping carts, product variations, and checkout functionality.",
    scope: "Stores & Products",
  },
  {
    num: "06",
    title: "Website Fixes & Improvements",
    description:
      "Fixing website issues, improving responsive layouts, correcting UI problems, updating existing features, and addressing common performance and functionality issues.",
    scope: "Fixes & Updates",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="w-full py-12 lg:py-16 border-t border-white/10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 p-5 mb-8 bg-surface-lowest border border-white/10 rounded-sm">
        <div>
          <span className="font-mono text-[10px] font-bold text-primary-container uppercase tracking-[0.12em]">
            03. Capabilities
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-surface uppercase tracking-tight mt-1">
            Web Development Services
          </h2>
        </div>
        <p className="font-sans text-xs sm:text-sm text-on-surface-variant max-w-xs leading-relaxed">
          Reliable collaboration with clear communication, milestones, and high
          attention to detail.
        </p>
      </div>

      <div className="border border-white/10 rounded-sm overflow-hidden divide-y divide-white/10">
        {SERVICES.map((service) => (
          <div
            key={service.num}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-6 px-5 bg-surface-low hover:bg-surface-card transition-colors items-baseline"
          >
            <div className="md:col-span-1">
              <span className="font-mono text-sm font-bold text-primary-container tabular-nums">
                {service.num}
              </span>
            </div>
            <div className="md:col-span-4">
              <h3 className="font-display text-xl font-medium text-on-surface uppercase tracking-tight">
                {service.title}
              </h3>
            </div>
            <div className="md:col-span-5">
              <p className="font-sans text-[15px] text-secondary leading-relaxed">
                {service.description}
              </p>
            </div>
            <div className="md:col-span-2 flex md:justify-end">
              <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                {service.scope}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
