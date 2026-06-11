export default function Pills({ items }) {
  return (
    <p className="font-serif text-xl leading-relaxed text-ink sm:text-2xl" aria-label="Research interests">
      {items.map((it, i) => (
        <span key={it.text}>
          {it.text}
          {i < items.length - 1 && (
            <span aria-hidden="true" className="mx-2.5 text-line-strong">·</span>
          )}
        </span>
      ))}
    </p>
  );
}
