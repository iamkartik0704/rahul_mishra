import { useEffect, useLayoutEffect, useRef, useState } from "react";

export default function SectionNav({ items, activeId, name, scrolled, progress }) {
  const listRef = useRef(null);
  const linkRefs = useRef({});
  const [marker, setMarker] = useState({ left: 0, width: 0 });

  // Position the sliding underline under the active nav item.
  useLayoutEffect(() => {
    const el = linkRefs.current[activeId];
    const list = listRef.current;
    if (!el || !list) return;
    setMarker({ left: el.offsetLeft, width: el.offsetWidth });
    // Keep the active item in view when the nav scrolls horizontally.
    el.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [activeId, scrolled, items]);

  useEffect(() => {
    const onResize = () => {
      const el = linkRefs.current[activeId];
      if (el) setMarker({ left: el.offsetLeft, width: el.offsetWidth });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeId]);

  return (
    <nav
      aria-label="Section navigation"
      className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur"
    >
      <div className="mx-auto flex max-w-3xl items-center gap-4 px-6 py-3">
        <span
          className={`hidden shrink-0 font-serif text-sm font-semibold text-ink transition-all duration-300 sm:block ${
            scrolled ? "max-w-[16rem] opacity-100" : "max-w-0 overflow-hidden opacity-0"
          }`}
        >
          {name}
        </span>

        <div
          ref={listRef}
          className="relative flex-1 overflow-x-auto
                     [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex w-max items-center gap-x-1 sm:mx-auto">
            {items.map((it) => {
              const active = activeId === it.id;
              return (
                <li key={it.id} className="shrink-0">
                  <a
                    ref={(el) => (linkRefs.current[it.id] = el)}
                    href={`#${it.id}`}
                    aria-current={active ? "true" : undefined}
                    className={`block whitespace-nowrap px-2.5 py-1 text-[0.78rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      active ? "text-accent" : "text-faint hover:text-ink"
                    }`}
                  >
                    {it.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Sliding active-section marker */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 h-[2px] bg-accent transition-all duration-300 ease-out"
            style={{ left: marker.left, width: marker.width }}
          />
        </div>
      </div>

      {/* Reading-progress bar */}
      <div
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        className="h-[3px] w-full bg-line"
      >
        <div
          className="h-full bg-accent transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </nav>
  );
}
