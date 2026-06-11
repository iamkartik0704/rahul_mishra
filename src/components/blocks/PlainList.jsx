import CitationLinks from "../CitationLinks.jsx";
import { displayText } from "../../lib/text.js";

export default function PlainList({ items }) {
  return (
    <ul role="list">
      {items.map((it, i) => (
        <li
          key={i}
          className="grid grid-cols-[1.25rem_1fr] border-b border-line py-3 first:pt-0 last:border-b-0"
        >
          <span aria-hidden="true" className="font-serif text-faint">—</span>
          <div className="min-w-0">
            <p className="text-[15.5px] leading-relaxed text-body">{displayText(it.text)}</p>
            {it.links?.length > 0 && (
              <div className="mt-1.5 text-[13px]">
                <CitationLinks links={it.links} />
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
