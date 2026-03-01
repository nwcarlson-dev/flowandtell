"use client";

interface Feature {
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
}

const FEATURES: Feature[] = [
  {
    title: "Mise en Place",
    subtitle: "Organization",
    description:
      "Everything in its place before service begins. We structure your workflow so every asset, task, and deliverable is ready the moment you need it.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="10" height="10" rx="2" />
        <rect x="18" y="4" width="10" height="10" rx="2" />
        <rect x="4" y="18" width="10" height="10" rx="2" />
        <rect x="18" y="18" width="10" height="10" rx="2" />
      </svg>
    ),
  },
  {
    title: "Expediting",
    subtitle: "Speed",
    description:
      "The best kitchens run on timing, not hustle. We streamline handoffs and eliminate bottlenecks so your projects ship on time, every time.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="16" r="12" />
        <polyline points="16,8 16,16 22,16" />
      </svg>
    ),
  },
  {
    title: "Plating",
    subtitle: "Presentation",
    description:
      "The final presentation matters as much as the prep. We ensure every deliverable looks polished, intentional, and ready to serve.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="18" r="10" />
        <path d="M10 18C10 14.686 12.686 12 16 12C19.314 12 22 14.686 22 18" />
        <line x1="16" y1="4" x2="16" y2="8" />
        <line x1="8" y1="6" x2="10" y2="9" />
        <line x1="24" y1="6" x2="22" y2="9" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-6xl px-6 pb-20 overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[600px] rounded-full bg-[var(--color-secondary)] opacity-[0.04] blur-[100px]" />
      <div className="relative mb-0" />

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 transition-all duration-300 hover:border-[var(--color-accent)] hover:shadow-lg"
          >
            <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] transition-colors group-hover:bg-[var(--color-accent)]/20">
              {f.icon}
            </div>
            <h3 className="text-xl font-semibold text-[var(--color-text)]">
              {f.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--color-secondary)]">
              {f.subtitle}
            </p>
            <p className="mt-3 leading-relaxed text-[var(--color-text-muted)]">
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
