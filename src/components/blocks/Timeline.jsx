export default function Timeline({ items }) {
  return (
    <ol aria-label="Professional experience">
      {items.map((it, i) => (
        <li key={i} className="border-b border-line py-4 first:pt-0 last:border-b-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-serif text-lg font-medium text-ink">{it.role}</h3>
            <span
              className={`shrink-0 text-xs uppercase tracking-[0.12em] tabular-nums ${
                it.current ? "font-semibold text-ink" : "text-faint"
              }`}
            >
              {it.period}
            </span>
          </div>
          <p className="mt-1 text-[15px] text-muted">{it.org}</p>
        </li>
      ))}
    </ol>
  );
}
