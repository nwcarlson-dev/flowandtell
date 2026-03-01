"use client";

export default function Hero() {
  return (
    <section className="border-t border-[var(--color-border)] px-6 py-12 text-center transition-colors duration-300">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
        The Concept
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
        Our Flow
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-[var(--color-text-muted)]">
        Efficiency and precision borrowed from professional kitchens, applied to modern projects.
      </p>
    </section>
  );
}
