type Item = { readonly q: string; readonly a: string };

/** Native <details>: keyboard accessible, zero JS, and full answers in HTML for SEO/AEO/GEO crawlers. */
export default function FaqList({ items }: { items: readonly Item[] }) {
  return (
    <div className="border-t border-neutral-200 divide-y divide-neutral-200">
      {items.map((f, idx) => (
        <details
          key={f.q}
          open={idx === 0}
          className="group py-6 sm:py-7"
          itemScope
          itemProp="mainEntity"
          itemType="https://schema.org/Question"
        >
          <summary className="flex items-center justify-between gap-6 cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden">
            <div className="flex items-baseline gap-4 sm:gap-6">
              <span className="font-mono text-xs text-neutral-400 font-medium shrink-0">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3
                itemProp="name"
                className="font-sans font-semibold text-lg sm:text-xl md:text-2xl text-neutral-950 tracking-tight group-hover:opacity-75 transition-opacity"
              >
                {f.q}
              </h3>
            </div>

            <span
              className="grid h-10 w-10 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-full border border-neutral-300 text-neutral-900 group-hover:border-neutral-950 transition-colors"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 20 20"
                className="h-4 w-4 transition-transform duration-300 group-open:rotate-45"
                fill="none"
              >
                <path
                  d="M10 3v14M3 10h14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </summary>

          <div
            className="pl-8 sm:pl-11 pr-4 pt-4"
            itemScope
            itemProp="acceptedAnswer"
            itemType="https://schema.org/Answer"
          >
            <p
              itemProp="text"
              className="font-sans text-neutral-600 max-w-[65ch] text-sm sm:text-base leading-relaxed"
            >
              {f.a}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}