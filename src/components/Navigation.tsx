"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme, LABELS, ThemeName } from "@/context/ThemeContext";

const THEMES: ThemeName[] = ["bistro", "zest", "artisan"];

const SWATCHES: Record<ThemeName, { bg: string; accent: string }> = {
  bistro: { bg: "#F9F7F2", accent: "#7A8D75" },
  zest: { bg: "#F0F2F5", accent: "#D4E157" },
  artisan: { bg: "#FFFBF0", accent: "#E07A5F" },
};

export default function Navigation() {
  const { theme, setTheme, label } = useTheme();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="/" className="flex items-center gap-2 text-xl font-semibold tracking-tight text-[var(--color-text)]">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M4 8C4 8 10 4 14 4C18 4 24 8 24 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M4 14C4 14 10 10 14 10C18 10 24 14 24 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M4 20C4 20 10 16 14 16C18 16 24 20 24 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="14" cy="24" r="2" fill="var(--color-accent)" />
          </svg>
          <span>Flow <span className="text-[var(--color-accent)]">&amp;</span> Tell</span>
        </a>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs font-medium text-[var(--color-text-muted)] sm:inline">What&rsquo;s your mood?</span>

          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)]"
              aria-haspopup="listbox"
              aria-expanded={open}
            >
              <span
                className="inline-block h-3 w-3 rounded-full border border-[var(--color-border)]"
                style={{ backgroundColor: SWATCHES[theme].accent }}
              />
              {label}
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`transition-transform ${open ? "rotate-180" : ""}`}>
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-52 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5 shadow-lg" role="listbox">
                {THEMES.map((t) => (
                  <button
                    key={t}
                    role="option"
                    aria-selected={theme === t}
                    onClick={() => { setTheme(t); setOpen(false); }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      theme === t
                        ? "bg-[var(--color-accent)]/10 font-medium text-[var(--color-accent)]"
                        : "text-[var(--color-text)] hover:bg-[var(--color-bg)]"
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <span
                        className="inline-block h-3.5 w-3.5 rounded-full border border-[var(--color-border)]"
                        style={{ backgroundColor: SWATCHES[t].accent }}
                      />
                      <span
                        className="inline-block h-3.5 w-3.5 rounded-full border border-[var(--color-border)]"
                        style={{ backgroundColor: SWATCHES[t].bg }}
                      />
                    </span>
                    {LABELS[t]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-chat"))}
            className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
}
