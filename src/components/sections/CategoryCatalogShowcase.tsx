"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import {
  BELT_CATEGORIES,
  type BeltCategory,
  type BeltItem,
} from "@/lib/catalog";

interface Props {
  category: BeltCategory;
  items: BeltItem[];
}

export default function CategoryCatalogShowcase({ category, items }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchCode, setSearchCode] = useState("");

  const filteredItems = searchCode.trim()
    ? items.filter((item) =>
        item.code.toLowerCase().includes(searchCode.trim().toLowerCase())
      )
    : items;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cat-hero-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [category.slug]);

  return (
    <div
      ref={containerRef}
      className="bg-[#F8F7F4] text-neutral-900 min-h-screen overflow-hidden"
    >
      {/* ========================================================
          1. CATEGORY EDITORIAL HERO
         ======================================================== */}
      <section
        className="pt-32 sm:pt-40 md:pt-44 pb-14 sm:pb-20 bg-[#F8F7F4] border-b border-neutral-200"
        aria-labelledby="category-hero-title"
      >
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12">
          {/* Breadcrumb & Category Index */}
          <div className="cat-hero-reveal flex flex-wrap items-center justify-between gap-4 mb-6">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-neutral-500"
            >
              <TransitionLink href="/" className="hover:text-neutral-950">
                Home
              </TransitionLink>
              <span>/</span>
              <TransitionLink href="/products" className="hover:text-neutral-950">
                Lookbook
              </TransitionLink>
              <span>/</span>
              <span className="text-neutral-950 font-semibold">
                {category.title}
              </span>
            </nav>

            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-medium">
              {items.length} STYLES &bull; {category.codePrefix}-{category.startNum} TO{" "}
              {category.codePrefix}-{category.endNum}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <span className="cat-hero-reveal font-mono text-xs uppercase tracking-[0.24em] text-neutral-400 block mb-3 font-medium">
                ( {category.number} ) COLLECTION SERIES
              </span>

              <h1
                id="category-hero-title"
                className="cat-hero-reveal font-sans font-bold text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] uppercase tracking-[-0.04em] text-neutral-950 leading-[0.93]"
              >
                {category.title}
              </h1>

              <p className="cat-hero-reveal mt-5 font-sans font-medium text-lg sm:text-xl text-neutral-800 max-w-2xl">
                {category.tagline}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="cat-hero-reveal font-sans text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                {category.description}
              </p>

              <ul className="cat-hero-reveal space-y-1.5 border-t border-neutral-200 pt-4 font-mono text-[11px] text-neutral-700">
                {category.highlights.map((item) => (
                  <li key={item}>&bull; {item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Category Switcher Tabs + Code Filter */}
          <div className="mt-12 pt-8 border-t border-neutral-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div
              className="flex flex-wrap items-center gap-2 sm:gap-3"
              role="navigation"
              aria-label="Belt categories"
            >
              {BELT_CATEGORIES.map((cat) => {
                const isActive = cat.slug === category.slug;
                return (
                  <TransitionLink
                    key={cat.slug}
                    href={`/products/${cat.slug}`}
                    className={`px-4 py-2.5 rounded-sm font-mono text-[11px] uppercase tracking-[0.16em] transition-colors border ${
                      isActive
                        ? "bg-neutral-950 text-white border-neutral-950 font-semibold"
                        : "bg-white text-neutral-700 border-neutral-300 hover:border-neutral-950 hover:text-neutral-950"
                    }`}
                  >
                    {cat.number}. {cat.shortTitle}
                  </TransitionLink>
                );
              })}
            </div>

            <div className="w-full lg:w-72">
              <label htmlFor="belt-code-search" className="sr-only">
                Filter by article code
              </label>
              <input
                id="belt-code-search"
                type="text"
                maxLength={30}
                value={searchCode}
                onChange={(e) =>
                  setSearchCode(e.target.value.replace(/[<>]/g, ""))
                }
                placeholder={`Filter code (e.g. ${category.codePrefix}-${category.startNum})`}
                className="w-full bg-white border border-neutral-300 focus:border-neutral-950 rounded-sm px-3.5 py-2.5 font-mono text-xs text-neutral-950 placeholder:text-neutral-400 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. CLEAN EDITORIAL BELT CARDS (Hover Zoom + Code Below, No Popup)
         ======================================================== */}
      <section
        className="py-16 sm:py-24 bg-white"
        aria-label={`${category.title} belt catalogue`}
      >
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12">
          {filteredItems.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-sans text-lg text-neutral-700">
                No belt matched code &ldquo;{searchCode}&rdquo; in {category.title}.
              </p>
              <button
                type="button"
                onClick={() => setSearchCode("")}
                className="font-mono text-xs uppercase tracking-wider text-neutral-950 border-b border-neutral-950 pb-1 cursor-pointer"
              >
                Show all {items.length} styles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-8 sm:gap-y-12">
              {filteredItems.map((belt, index) => (
                <article
                  key={belt.code}
                  className="group flex flex-col select-none"
                  itemScope
                  itemType="https://schema.org/Product"
                >
                  <meta itemProp="sku" content={belt.code} />
                  <meta itemProp="name" content={belt.name} />
                  <meta itemProp="brand" content="SS International" />
                  <meta itemProp="category" content={belt.categoryTitle} />
                  <meta itemProp="description" content={belt.leatherSpec} />

                  {/* Full-Bleed Image Card with Smooth Hover Zoom */}
                  <div className="w-full block relative aspect-square rounded-sm overflow-hidden bg-[#EFEDE8] shadow-sm">
                    <Image
                      src={belt.image}
                      alt={`${belt.code} — ${belt.categoryTitle} Genuine Leather Belt by SS International`}
                      fill
                      priority={index < 4}
                      loading={index < 4 ? "eager" : "lazy"}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Minimal Article Code Below Card */}
                  <h2 className="mt-3 font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-neutral-950">
                    {belt.code}
                  </h2>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ========================================================
          3. BOTTOM WHOLESALE & SAMPLING CTA BANNER
         ======================================================== */}
      <section className="py-16 sm:py-24 border-t border-neutral-200 bg-[#F8F7F4]">
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-neutral-500 block mb-3 font-medium">
              CUSTOM PRIVATE LABEL &amp; OEM
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-5xl uppercase tracking-[-0.03em] text-neutral-950 leading-[0.96]">
              CUSTOMIZE ANY CODE <br />
              FOR YOUR BRAND.
            </h2>
            <p className="mt-4 font-sans text-sm sm:text-base text-neutral-600 leading-relaxed">
              Every {category.title} style can be tailored with your custom hide grain, Pantone colour, buckle finish, and logo embossing. Trial MOQ: 500 pcs &bull; Standard MOQ: 1,000 pcs &bull; Samples in 1–2 weeks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <TransitionLink
              href="/contact"
              className="inline-flex items-center gap-3 bg-neutral-950 text-white font-mono text-xs uppercase tracking-widest px-7 py-4 rounded-sm hover:bg-neutral-800 transition-colors"
            >
              <span>Request Sample &amp; FOB Quote</span>
              <span aria-hidden="true">↗</span>
            </TransitionLink>

            <TransitionLink
              href="/products"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neutral-950 border-b border-neutral-950 pb-1.5 hover:opacity-70 transition-opacity"
            >
              <span>All Categories</span>
              <span aria-hidden="true">↗</span>
            </TransitionLink>
          </div>
        </div>
      </section>
    </div>
  );
}