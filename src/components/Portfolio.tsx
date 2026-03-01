"use client";

interface Project {
  name: string;
  type: string;
  description: string;
  href: string;
  siteBg: string;
  navBorder: string;
  accent: string;
  heroImage: string;
  logo: string;
  logoWhite: string;
  headline: string;
  subtitle: string;
  font: string;
  external?: boolean;
}

const PROJECTS: Project[] = [
  {
    name: "Hearth & Char",
    type: "Pizza Restaurant",
    description: "Wood-fired pizza, menu, gallery, social feed, and contact.",
    href: "/examples/pie",
    siteBg: "#FFF8F0",
    navBorder: "#E8D5C4",
    accent: "#C0392B",
    heroImage: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=500&fit=crop",
    logo: "/logos/hearth-and-char-logo.png",
    logoWhite: "/logos/hearth-and-char-logo-white.png",
    headline: "Wood-Fired Pizza",
    subtitle: "Handcrafted dough. Local ingredients. 900-degree oven.",
    font: "'Georgia', serif",
  },
  {
    name: "The Daily Grind",
    type: "Coffee Shop",
    description: "Specialty coffee and scratch-made food, rotating menus.",
    href: "/examples/brew",
    siteBg: "#FAF7F2",
    navBorder: "#E8DFCE",
    accent: "#8B6914",
    heroImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=500&fit=crop",
    logo: "/logos/daily-grind-logo.png",
    logoWhite: "/logos/daily-grind-logo-white.png",
    headline: "Coffee & Kitchen",
    subtitle: "Specialty coffee and scratch-made food, every morning.",
    font: "system-ui, -apple-system, 'Segoe UI', sans-serif",
  },
  {
    name: "Smoke & Oak",
    type: "BBQ & Smokehouse",
    description: "Texas-style smokehouse with full menu and sell-out alerts.",
    href: "/examples/flame",
    siteBg: "#F5F0E8",
    navBorder: "#E0D8C8",
    accent: "#D4920B",
    heroImage: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=500&fit=crop",
    logo: "/logos/smoke-and-oak-logo-dark.png",
    logoWhite: "/logos/smoke-and-oak-logo-white.png",
    headline: "Low & Slow",
    subtitle: "Smoked daily over post oak and pecan.",
    font: "'Trebuchet MS', 'Helvetica Neue', Arial, sans-serif",
  },
  {
    name: "Pie POS",
    type: "Point of Sale System",
    description: "Custom POS for restaurant operations and kitchen workflows.",
    href: "https://github.com/nathanamacbookair/pie",
    siteBg: "#1E293B",
    navBorder: "#334155",
    accent: "#3B82F6",
    heroImage: "",
    logo: "",
    logoWhite: "",
    headline: "",
    subtitle: "",
    font: "system-ui, sans-serif",
    external: true,
  },
];

export default function Portfolio() {
  return (
    <section className="relative px-6 pt-24 pb-16 overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-[var(--color-accent)] opacity-[0.04] blur-[100px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
            Portfolio
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            Our Work
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--color-text-muted)]">
            Click any project to explore the full site.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.filter((p) => !p.external).map((project) => (
            <a
              key={project.name}
              href={project.href}
              className="group block overflow-hidden rounded-2xl border border-[var(--color-border)] transition-all duration-300 hover:shadow-xl hover:border-[var(--color-accent)]"
              style={{ fontFamily: project.font }}
            >
              {/* Mini nav bar */}
              <div
                className="flex items-center px-4 py-2.5 border-b"
                style={{ backgroundColor: project.siteBg, borderColor: project.navBorder }}
              >
                <img
                  src={project.logo}
                  alt={project.name}
                  className="h-10"
                />
              </div>

              {/* Hero preview */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={project.heroImage}
                  alt={project.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-5 text-center text-white">
                  <img
                    src={project.logoWhite}
                    alt={`${project.name} logo`}
                    className="mb-1.5 h-14 drop-shadow-md"
                  />
                  <p className="text-lg font-bold leading-tight drop-shadow-md">{project.headline}</p>
                  <p className="mt-0.5 text-[10px] text-white/70">{project.subtitle}</p>
                  <span
                    className="mt-2 inline-block rounded-full px-3 py-1 text-[9px] font-semibold text-white"
                    style={{ backgroundColor: project.accent }}
                  >
                    View Menu
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Pie POS card — hidden for now
        {PROJECTS.filter((p) => p.external).map((project) => (
          <a
            key={project.name}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 flex items-center justify-between overflow-hidden rounded-2xl border border-[var(--color-border)] px-8 py-6 transition-all duration-300 hover:shadow-lg hover:border-[var(--color-accent)]"
            style={{ backgroundColor: project.siteBg }}
          >
            <div>
              <h3 className="text-lg font-semibold text-white">{project.name}</h3>
              <p className="mt-1 text-sm text-white/60">{project.type} &mdash; {project.description}</p>
            </div>
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform group-hover:translate-x-1"
              style={{ backgroundColor: `${project.accent}20`, color: project.accent }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        ))}
        */}
      </div>
    </section>
  );
}
