import { useMemo, useState, useEffect } from "react";
import data from "./data/profileData.json";
import Masthead from "./components/Masthead.jsx";
import SectionNav from "./components/SectionNav.jsx";
import Section from "./components/Section.jsx";

export default function App() {
  const { identity, biography, sections } = data;

  // Navigation derives from the data layer — edit profileData.json and the
  // menu, scrollspy, and content all follow automatically.
  const navItems = useMemo(
    () => [
      { id: "about", label: "About" },
      ...sections.map((s) => ({ id: s.id, label: s.nav ?? s.title })),
    ],
    [sections]
  );
  const navIds = useMemo(() => navItems.map((n) => n.id), [navItems]);

  const [activeId, setActiveId] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 320);
      setProgress(max > 0 ? Math.min(100, (y / max) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const els = navIds.map((id) => document.getElementById(id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (vis[0]) setActiveId(vis[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.5, 1] }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [navIds]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50
                   focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to main content
      </a>

      <Masthead identity={identity} />

      <SectionNav
        items={navItems}
        activeId={activeId}
        name={identity.name}
        scrolled={scrolled}
        progress={progress}
      />

      <main id="main" className="mx-auto max-w-3xl px-6 pb-24">
        {/* Biography */}
        <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 pt-12 sm:pt-16">
          <h2 id="about-heading" className="eyebrow mb-6 text-faint">
            Biography
          </h2>
          <div className="space-y-5">
            {biography.map((para, i) => (
              <p
                key={i}
                className={`text-[17px] leading-[1.75] text-body ${i === 0 ? "dropcap" : ""}`}
              >
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* Data-driven sections */}
        {sections.map((section, i) => (
          <Section key={section.id} section={section} index={i + 1} />
        ))}

        <footer className="mt-16 border-t border-line-strong pt-6 text-center">
          <span aria-hidden="true" className="mx-auto mb-4 block h-[3px] w-10 bg-accent" />
          <p className="eyebrow text-accent">Indian Institute of Technology Patna</p>
          <p className="mt-3 text-sm text-muted">
            {identity.name} · {identity.department}
          </p>
          <a
            href={identity.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm text-accent underline decoration-accent/30 underline-offset-[3px] transition-colors hover:decoration-accent"
          >
            Official IIT Patna profile ↗
          </a>
        </footer>
      </main>

      <a
        href="#about"
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-30 rounded-full border border-line bg-paper px-4 py-2
                    text-xs font-medium uppercase tracking-[0.12em] text-ink shadow-sm transition-all
                    hover:border-accent hover:text-accent ${
                      scrolled ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
                    }`}
      >
        ↑ Top
      </a>
    </>
  );
}
