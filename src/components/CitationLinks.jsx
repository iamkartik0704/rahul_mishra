// Derive a short, meaningful label for a resource link.
function labelFor(href, fallback) {
  const h = (href || "").toLowerCase();
  if (h.includes("ieeexplore")) return "IEEE Xplore";
  if (h.includes("doi.org") || h.includes("/doi/")) return "DOI";
  if (h.includes("dl.acm") || h.includes("acm.org")) return "ACM";
  if (h.includes("springer")) return "Springer";
  if (h.includes("sciencedirect") || h.includes("elsevier")) return "ScienceDirect";
  if (h.includes("arxiv")) return "arXiv";
  if (h.endsWith(".pdf")) return "PDF";
  const clean = (fallback || "").replace(/[[\]()]/g, "").trim();
  if (clean && !/^link$/i.test(clean) && clean.length <= 24) return clean;
  return "View";
}

export default function CitationLinks({ links, context }) {
  if (!links || links.length === 0) return null;
  return (
    <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
      {links.map((lnk, i) => (
        <a
          key={lnk.href + i}
          href={lnk.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${labelFor(lnk.href, lnk.label)}${context ? ` — ${context}` : ""} (opens in new tab)`}
          className="font-medium text-accent underline decoration-accent/30 underline-offset-[3px]
                     transition-colors hover:decoration-accent"
        >
          {labelFor(lnk.href, lnk.label)}
          <span aria-hidden="true" className="ml-0.5 text-accent/60">↗</span>
        </a>
      ))}
    </span>
  );
}
