import CitationLinks from "../CitationLinks.jsx";
import { displayText, extractTitle } from "../../lib/text.js";

export default function CardList({ items }) {
  return (
    <ol role="list">
      {items.map((it, i) => {
        const text = displayText(it.text);
        const title = extractTitle(text);
        return (
          <li
            key={i}
            className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-b border-line py-5 first:pt-0 last:border-b-0"
          >
            <span
              aria-hidden="true"
              className="select-none pt-0.5 font-serif text-sm text-accent/70 tabular-nums"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <p className="text-[15.5px] leading-relaxed text-body">{text}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
                {it.year && (
                  <span className="font-medium uppercase tracking-[0.1em] text-faint tabular-nums">
                    {it.year}
                  </span>
                )}
                {it.year && it.links?.length > 0 && (
                  <span aria-hidden="true" className="text-line-strong">·</span>
                )}
                <CitationLinks links={it.links} context={title || undefined} />
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
