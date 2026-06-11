export default function Masthead({ identity }) {
  const phoneHref = `tel:${identity.phone.replace(/[^\d+]/g, "")}`;
  return (
    <header className="px-6 pt-12 text-center sm:pt-16">
      <div className="mx-auto max-w-2xl">
        <img
          src={identity.photo.webp}
          onError={(e) => {
            if (!e.currentTarget.dataset.fb) {
              e.currentTarget.dataset.fb = "1";
              e.currentTarget.src = identity.photo.jpg;
            }
          }}
          width="92"
          height="92"
          alt={`Portrait of ${identity.name}`}
          fetchPriority="high"
          className="mx-auto mb-7 h-[92px] w-[92px] rounded-full object-cover object-top
                     grayscale ring-1 ring-line transition-[filter] duration-500 hover:grayscale-0"
        />

        <div className="border-t border-line-strong pt-6">
          <span aria-hidden="true" className="mx-auto mb-4 block h-[3px] w-10 bg-accent" />
          <p className="eyebrow text-accent">{identity.institute}</p>

          <h1 className="mt-3 font-serif text-[2.7rem] font-bold leading-[1.04] tracking-[-0.02em] text-ink sm:text-[4rem]">
            {identity.name}
          </h1>

          <p className="mt-4 font-serif text-lg italic text-muted sm:text-xl">
            {identity.designation}
            <span className="not-italic text-faint"> · </span>
            {identity.department}
          </p>
        </div>

        <address className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 border-t border-line pt-5 text-sm not-italic text-muted">
          <a
            href={`mailto:${identity.email}`}
            className="underline decoration-line underline-offset-[3px] transition-colors hover:text-accent hover:decoration-accent"
          >
            {identity.email}
          </a>
          <span aria-hidden="true" className="text-faint">·</span>
          <a
            href={phoneHref}
            className="underline decoration-line underline-offset-[3px] transition-colors hover:text-accent hover:decoration-accent"
          >
            {identity.phone}
          </a>
          <span aria-hidden="true" className="text-faint">·</span>
          <span>Dept. of CSE, IIT Patna</span>
        </address>
      </div>
    </header>
  );
}
