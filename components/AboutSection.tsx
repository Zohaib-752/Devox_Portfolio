import { Database, LayoutTemplate, Package, Terminal } from "lucide-react";

const STACK_CATEGORIES = [
  {
    code: "01. Frontend Development",
    icon: Terminal,
    items: [
      { name: "React & Component-Based UI", level: "Primary", accent: true },
      { name: "JavaScript (ES6+)", level: "Primary", accent: true },
      { name: "Tailwind CSS & Bootstrap", level: "Styling", accent: true },
      { name: "Responsive Web Design", level: "Mobile-first", accent: false },
      { name: "HTML5 & Semantic Markup", level: "Structure", accent: false },
    ],
  },
  {
    code: "02. Backend & Database",
    icon: Database,
    items: [
      { name: "Laravel Framework", level: "Primary", accent: true },
      { name: "PHP", level: "Backend", accent: true },
      { name: "REST API Integration", level: "API", accent: true },
      { name: "MySQL & Database Queries", level: "Database", accent: false },
      {
        name: "Authentication & Authorization",
        level: "Security",
        accent: false,
      },
    ],
  },
  {
    code: "03. WordPress & Commerce",
    icon: LayoutTemplate,
    items: [
      { name: "WordPress Development", level: "CMS", accent: true },
      {
        name: "Advanced Custom Fields (ACF)",
        level: "Custom Data",
        accent: true,
      },
      {
        name: "Custom Post Types & Taxonomies",
        level: "Content",
        accent: false,
      },
      { name: "Elementor Page Building", level: "UI", accent: false },
      {
        name: "WooCommerce Setup & Customization",
        level: "E-Commerce",
        accent: false,
      },
    ],
  },
  {
    code: "04. Tools & Workflow",
    icon: Package,
    items: [
      { name: "Git & GitHub", level: "Version Control", accent: true },
      { name: "Vite & npm", level: "Frontend Tools", accent: false },
      { name: "Composer", level: "PHP Packages", accent: false },
      { name: "Postman", level: "API Testing", accent: false },
      { name: "Web Hosting & Deployment", level: "Deployment", accent: false },
    ],
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full py-12 lg:py-16 border-t border-white/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Background & Statement */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="font-mono text-[10px] font-bold text-primary-container uppercase tracking-[0.12em]">
              02. Background
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-surface uppercase tracking-tight mt-2 mb-6 text-balance">
              Building Practical Web Solutions.
            </h2>

            <div className="space-y-4 font-sans text-[15px] leading-relaxed text-secondary">
              <p>
                I'm Zohaib, a web developer based in Pakistan focused on
                building modern web applications and websites. I work with React
                and Laravel to develop interactive interfaces and backend
                functionality, along with WordPress and WooCommerce for
                content-driven websites and online stores.
              </p>
              <p>
                I enjoy turning ideas into functional, user-friendly websites.
                From building reusable React components and connecting APIs to
                managing website content and custom WordPress functionality, I
                focus on clean structure, practical solutions, and maintainable
                code.
              </p>
            </div>
          </div>

          <div className="p-5 bg-surface-low mt-8 border border-white/10 rounded-sm">
            <span className="font-mono text-[10px] font-bold text-outline uppercase tracking-[0.12em] block mb-1.5">
              Engineering Ethos
            </span>
            <p className="font-mono text-xs text-on-surface italic leading-relaxed">
              &ldquo;Build for the people who use it, and the people who
              maintain it.&rdquo;
            </p>
          </div>
        </div>

        {/* Technical Stack Matrix */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="pb-2.5 flex items-center justify-between border-b border-white/10">
            <span className="font-mono text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.12em]">
              Tech Stack
            </span>
            <span className="font-mono text-xs text-primary-container">
              Tools & Technologies
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {STACK_CATEGORIES.map((category) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.code}
                  className="p-5 bg-surface-low flex flex-col gap-3 border border-white/10 rounded-sm"
                >
                  <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                    <span className="font-mono text-[10px] font-bold text-primary-container uppercase tracking-[0.1em]">
                      {category.code}
                    </span>
                    <Icon className="w-4 h-4 text-on-surface-variant" />
                  </div>

                  <ul className="space-y-2 font-mono text-[11px] pt-1">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="text-on-surface truncate">
                          {item.name}
                        </span>
                        <span
                          className={`shrink-0 ${
                            item.accent
                              ? "text-primary-container"
                              : "text-outline"
                          }`}
                        >
                          {item.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
