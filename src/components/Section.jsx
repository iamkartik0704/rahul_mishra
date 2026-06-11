import Pills from "./blocks/Pills.jsx";
import Timeline from "./blocks/Timeline.jsx";
import CardList from "./blocks/CardList.jsx";
import PlainList from "./blocks/PlainList.jsx";
import TagGrid from "./blocks/TagGrid.jsx";

const LAYOUTS = {
  pills: Pills,
  timeline: Timeline,
  cards: CardList,
  list: PlainList,
  tags: TagGrid,
};

export default function Section({ section, index }) {
  const Block = LAYOUTS[section.layout] ?? PlainList;
  const headingId = `${section.id}-heading`;
  return (
    <section id={section.id} aria-labelledby={headingId} className="scroll-mt-24 pt-12 sm:pt-14">
      <header className="mb-6 flex items-center gap-3 sm:gap-4">
        {index != null && (
          <span aria-hidden="true" className="font-serif text-sm font-semibold text-accent tabular-nums">
            {String(index).padStart(2, "0")}
          </span>
        )}
        <h2 id={headingId} className="eyebrow shrink-0 text-ink">
          {section.title}
        </h2>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        {section.count && (
          <span className="shrink-0 font-serif text-sm text-faint tabular-nums" aria-hidden="true">
            {section.items.length}
          </span>
        )}
      </header>
      <Block items={section.items} />
    </section>
  );
}
