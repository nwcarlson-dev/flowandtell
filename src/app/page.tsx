import Navigation from "@/components/Navigation";
import Portfolio from "@/components/Portfolio";
import Hero from "@/components/Hero";
import Features from "@/components/Features";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Portfolio />
        <Hero />
        <Features />
      </main>
      <footer className="border-t border-[var(--color-border)] py-8 text-center text-sm text-[var(--color-text-muted)] transition-colors duration-300">
        <p>&copy; {new Date().getFullYear()} Flow &amp; Tell. All rights reserved.</p>
      </footer>
    </>
  );
}
