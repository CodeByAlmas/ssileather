"use client";

import Image from "next/image";
import { TransitionLink } from "@/components/motion/TransitionProvider";

interface CreationSlide {
  code: string;
  categoryTitle: string;
  href: string;
  image: string;
  spec: string;
}

// Aapki public/products/ folders ki existing PNG images se linked
const LATEST_CREATIONS: CreationSlide[] = [
  {
    code: "SS-FB-102",
    categoryTitle: "Tailored & Formals",
    href: "/products/tailored-formals",
    image: "/products/tailored-formals/SS-FB-102.png",
    spec: "32mm • Box Calf Dress Profile",
  },
  {
    code: "SS-CB-102",
    categoryTitle: "Everyday Casuals",
    href: "/products/everyday-casuals",
    image: "/products/everyday-casuals/SS-CB-102.png",
    spec: "38mm • Drum-Dyed Full Grain",
  },
  {
    code: "SS-LB-102",
    categoryTitle: "Women's & Ladies",
    href: "/products/womens-ladies",
    image: "/products/womens-ladies/SS-LB-102.png",
    spec: "22mm • Soft Nappa Waist Silhouette",
  },
  {
    code: "SS-FNB-102",
    categoryTitle: "Artisan & Fashion",
    href: "/products/artisan-fashion",
    image: "/products/artisan-fashion/SS-FNB-102.png",
    spec: "35mm • Hand-Loomed Polo Weave",
  },
  {
    code: "SS-FB-108",
    categoryTitle: "Tailored & Formals",
    href: "/products/tailored-formals",
    image: "/products/tailored-formals/SS-FB-108.png",
    spec: "35mm • Italian Burnished Edge",
  },
  {
    code: "SS-CB-110",
    categoryTitle: "Everyday Casuals",
    href: "/products/everyday-casuals",
    image: "/products/everyday-casuals/SS-CB-110.png",
    spec: "40mm • Contrast Saddle Stitch",
  },
  {
    code: "SS-LB-108",
    categoryTitle: "Women's & Ladies",
    href: "/products/womens-ladies",
    image: "/products/womens-ladies/SS-LB-108.png",
    spec: "25mm • Brushed Light-Gold Buckle",
  },
  {
    code: "SS-FNB-108",
    categoryTitle: "Artisan & Fashion",
    href: "/products/artisan-fashion",
    image: "/products/artisan-fashion/SS-FNB-108.png",
    spec: "38mm • Embossed Bridle Leather",
  },
];

export default function LatestCreationsMarquee() {
  // Seamless infinite conveyor loop ke liye array duplicate kiya gaya hai
  const CONVEYOR_ITEMS = [...LATEST_CREATIONS, ...LATEST_CREATIONS];

  return (
    <section
      className="bg-[#F8F7F4] py-18 sm:py-24 md:py-28 border-t border-neutral-200 overflow-hidden"
      aria-labelledby="latest-creations-title"
      itemScope
      itemType="https://schema.org/ItemList"
    >
      <meta itemProp="name" content="Latest Leather Belt Creations — SS International" />
      <meta itemProp="numberOfItems" content={String(LATEST_CREATIONS.length)} />

      {/* Section Header */}
      <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12 pb-12 sm:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-neutral-500 block mb-3 font-medium">
              FROM THE KANPUR STUDIO // NEW RELEASES
            </span>
            <h2
              id="latest-creations-title"
              className="font-sans font-black text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] uppercase tracking-[-0.035em] text-neutral-950 leading-[0.94]"
            >
              OUR LATEST <br className="hidden sm:inline" />
              CREATIONS.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between lg:justify-end gap-6 lg:gap-10">
            <p className="font-sans text-neutral-600 text-sm sm:text-[15px] leading-relaxed max-w-sm">
              Freshly developed silhouettes off our Kanpur sampling bench—ready for private-label customization and export orders.
            </p>

            <TransitionLink
              href="/products"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neutral-950 border-b border-neutral-950 pb-1.5 hover:opacity-70 transition-opacity shrink-0"
            >
              <span>Explore Full Lookbook</span>
              <span aria-hidden="true">↗</span>
            </TransitionLink>
          </div>
        </div>
      </div>

      {/* Continuous Conveyor Belt Track (Pauses smoothly on hover) */}
      <div className="relative py-2">
        {/* Left & Right Soft Alabaster Edge Fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 md:w-32 bg-gradient-to-r from-[#F8F7F4] to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 md:w-32 bg-gradient-to-l from-[#F8F7F4] to-transparent z-10"
          aria-hidden="true"
        />

        <div
          className="marquee w-full overflow-hidden group"
          role="region"
          aria-label="Latest leather belt creations conveyor"
        >
          <div className="marquee-track flex items-stretch gap-5 sm:gap-7 pr-5 sm:pr-7 group-hover:[animation-play-state:paused]">
            {CONVEYOR_ITEMS.map((item, idx) => {
              const isDuplicate = idx >= LATEST_CREATIONS.length;
              return (
                <article
                  key={`${item.code}-${idx}`}
                  {...(!isDuplicate && {
                    itemProp: "itemListElement",
                    itemScope: true,
                    itemType: "https://schema.org/Product",
                  })}
                  aria-hidden={isDuplicate}
                  className="shrink-0 w-[230px] sm:w-[280px] md:w-[320px] flex flex-col"
                >
                  {!isDuplicate && (
                    <>
                      <meta itemProp="sku" content={item.code} />
                      <meta itemProp="name" content={`${item.categoryTitle} — ${item.code}`} />
                      <meta itemProp="brand" content="SS International" />
                    </>
                  )}

                  <TransitionLink
                    href={item.href}
                    tabIndex={isDuplicate ? -1 : undefined}
                    className="block group/card focus:outline-none"
                  >
                    {/* Full-Bleed Stone Studio Frame */}
                    <div className="relative aspect-square w-full rounded-sm overflow-hidden bg-[#EFEDE8] border border-neutral-200/80 shadow-xs">
                      <Image
                        src={item.image}
                        alt={
                          isDuplicate
                            ? ""
                            : `${item.code} — ${item.categoryTitle} Leather Belt by SS International`
                        }
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 230px, (max-width: 1024px) 280px, 320px"
                        className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
                      />
                    </div>

                    {/* Clean Editorial Caption Below Card */}
                    <div className="mt-3.5 flex items-baseline justify-between gap-3">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400 block">
                          {item.categoryTitle}
                        </span>
                        <h3 className="mt-0.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-neutral-950">
                          {item.code}
                        </h3>
                      </div>

                      <span
                        className="font-mono text-xs text-neutral-400 group-hover/card:text-neutral-950 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 transition-all"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </div>
                  </TransitionLink>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}