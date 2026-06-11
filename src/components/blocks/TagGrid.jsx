function parseCourse(text) {
  const m = text.match(/^([A-Z]{2,}\s?\d{3,4})\s+(.*)$/);
  return m ? { code: m[1].replace(/\s+/g, ""), title: m[2] } : { code: null, title: text };
}

export default function TagGrid({ items }) {
  return (
    <ul role="list" className="grid sm:grid-cols-2 sm:gap-x-10">
      {items.map((it, i) => {
        const { code, title } = parseCourse(it.text);
        return (
          <li
            key={i}
            className="flex items-baseline gap-3 border-b border-line py-2.5 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
          >
            {code && (
              <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.1em] tabular-nums text-faint">
                {code}
              </span>
            )}
            <span className="font-serif text-[15.5px] text-ink">{title}</span>
          </li>
        );
      })}
    </ul>
  );
}
