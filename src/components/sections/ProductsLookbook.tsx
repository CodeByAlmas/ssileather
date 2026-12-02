"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TransitionLink } from "@/components/motion/TransitionProvider";

gsap.registerPlugin(ScrollTrigger);

interface BeltCard {
  id: string;
  title: string;
  code: string;
  spec: string;
  slug: string;
  image: string;
  slot: "left" | "mid" | "right";
}

interface BeltCategorySection {
  index: string;
  id: string;
  categoryHref: string;
  headingLines: string[];
  bgClass: "bg-white" | "bg-[#F8F7F4]";
  summary: string;
  thickness: string;
  moq: string;
  cards: BeltCard[];
}

// Apni images lagane ke liye public/lookbook/ me photos rakh kar neeche `image` path replace kar dein
const BELT_CATEGORIES: BeltCategorySection[] = [
  {
    index: "(01)",
    id: "formal-belts",
    categoryHref: "/products/tailored-formals",
    headingLines: ["TAILORED &", "FORMAL."],
    bgClass: "bg-white",
    summary:
      "Clean, structured dress belts with hand-burnished edges, feather-edge padding, and REACH-compliant nickel-free brushed or matte buckles for tailored menswear.",
    thickness: "3.0mm – 3.5mm Calf & Buff",
    moq: "500 trial / 1,000 bulk",
    cards: [
      {
        id: "formal-1",
        title: "Milanese Padded Dress Belt",
        code: "SS-FB-102",
        spec: "32mm • Box Calf Finish • Brushed Satin Buckle",
        slug: "products/tailored-formals",
        image: "/lookbook/formal-1.jpg",
        slot: "left",
      },
      {
        id: "formal-2",
        title: "Executive Edge-Burnished",
        code: "SS-FB-108",
        spec: "35mm • Italian Edge Paint • Gunmetal Pin",
        slug: "products/tailored-formals",
        image: "/lookbook/formal-2.jpg",
        slot: "mid",
      },
      {
        id: "formal-3",
        title: "Savile Row Aniline Belt",
        code: "SS-FB-119",
        spec: "30mm • Full-Grain Aniline • Nickel-Free Brass",
        slug: "products/tailored-formals",
        image: "/lookbook/formal-3.jpg",
        slot: "right",
      },
    ],
  },
  {
    index: "(02)",
    id: "casual-belts",
    categoryHref: "/products/everyday-casuals",
    headingLines: ["EVERYDAY", "CASUALS."],
    bgClass: "bg-[#F8F7F4]",
    summary:
      "Supple full-grain, vegetable-tanned, and heavy harness everyday straps crafted in Kanpur with contrast saddle stitching, washed patinas, and antique hardware.",
    thickness: "3.6mm – 4.2mm Full-Grain",
    moq: "500 trial / 1,000 bulk",
    cards: [
      {
        id: "casual-1",
        title: "Veg-Tan Bridle Everyday",
        code: "SS-CB-102",
        spec: "38mm • Drum-Dyed Hide • Antique Brass Roller",
        slug: "products/everyday-casuals",
        image: "/lookbook/casual-1.jpg",
        slot: "left",
      },
      {
        id: "casual-2",
        title: "Heavy Stitch Harness Strap",
        code: "SS-CB-118",
        spec: "40mm • Waxed Contrast Stitch • Matte Nickel",
        slug: "products/everyday-casuals",
        image: "/lookbook/casual-2.jpg",
        slot: "mid",
      },
      {
        id: "casual-3",
        title: "Tumbled Vintage Saddle",
        code: "SS-CB-138",
        spec: "38mm • Hand-Rubbed Patina • Solid Brass",
        slug: "products/everyday-casuals",
        image: "/lookbook/casual-3.jpg",
        slot: "right",
      },
    ],
  },
  {
    index: "(03)",
    id: "ladies-belts",
    categoryHref: "/products/womens-ladies",
    headingLines: ["WOMEN'S &", "LADIES."],
    bgClass: "bg-white",
    summary:
      "Slim, sculpted women's waist and hip silhouettes in soft nappa, grained calf, and seasonal Pantone palettes with custom jewellery-grade buckles and keepers.",
    thickness: "2.8mm – 3.2mm Nappa & Calf",
    moq: "500 trial / 1,000 bulk",
    cards: [
      {
        id: "ladies-1",
        title: "Slim Sculpted Waist Belt",
        code: "SS-LB-102",
        spec: "20mm • Soft Nappa Grain • Gold-Tone Keeper",
        slug: "products/womens-ladies",
        image: "/lookbook/ladies-1.jpg",
        slot: "left",
      },
      {
        id: "ladies-2",
        title: "Contour Trouser Silhouette",
        code: "SS-LB-110",
        spec: "25mm • Smooth Aniline • Minimalist Pin",
        slug: "products/womens-ladies",
        image: "/lookbook/ladies-2.jpg",
        slot: "mid",
      },
      {
        id: "ladies-3",
        title: "Atelier Capsule Dress",
        code: "SS-LB-120",
        spec: "28mm • Custom Debossed Loop • Export Grade",
        slug: "products/womens-ladies",
        image: "/lookbook/ladies-3.jpg",
        slot: "right",
      },
    ],
  },
  {
    index: "(04)",
    id: "fashion-belts",
    categoryHref: "/products/artisan-fashion",
    headingLines: ["ARTISAN &", "FASHION."],
    bgClass: "bg-[#F8F7F4]",
    summary:
      "Statement seasonal pieces—including hand-stitched Argentine polo weaves, dual-tone reversible twist belts, embossed textures, and canvas-leather hybrids.",
    thickness: "3.2mm – 4.0mm Custom",
    moq: "500 trial / 1,000 bulk",
    cards: [
      {
        id: "fashion-1",
        title: "Argentine Polo Weave",
        code: "SS-FNB-102",
        spec: "35mm • Hand-Loomed Thread • Havana Hide",
        slug: "products/artisan-fashion",
        image: "/lookbook/fashion-1.jpg",
        slot: "left",
      },
      {
        id: "fashion-2",
        title: "Dual-Tone Twist Reversible",
        code: "SS-FNB-110",
        spec: "35mm • Black / Tan Reversible • Swivel Buckle",
        slug: "products/artisan-fashion",
        image: "/lookbook/fashion-2.jpg",
        slot: "mid",
      },
      {
        id: "fashion-3",
        title: "Embossed & Braided Statement",
        code: "SS-FNB-120",
        spec: "38mm • Custom Pattern Roll • Signature Hardware",
        slug: "products/artisan-fashion",
        image: "/lookbook/fashion-3.jpg",
        slot: "right",
      },
    ],
  },
];

export default function ProductsLookbook() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BELT_CATEGORIES.filter((sec) => {
      if (activeCategory !== "all" && sec.id !== activeCategory) return false;
      if (!q) return true;
      const inHeading = sec.headingLines.join(" ").toLowerCase().includes(q);
      const inSummary = sec.summary.toLowerCase().includes(q);
      const inCards = sec.cards.some(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.spec.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q)
      );
      return inHeading || inSummary || inCards;
    });
  }, [searchQuery, activeCategory]);

  const handleMouseMoveCursor = (e: React.MouseEvent) => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1,
      ease: "power2.out",
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMoveCursor}
      className={`bg-white text-neutral-900 overflow-hidden relative select-none ${
        cursorVisible ? "cursor-none" : ""
      }`}
      itemScope
      itemType="https://schema.org/CollectionPage"
    >
      <meta itemProp="name" content="SS International Leather Belt Lookbook" />
      <meta itemProp="url" content="https://www.ssileather.com/products" />

      {/* Enlarged Magnetic "View ↗" Circle Cursor */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-white text-black font-sans text-xs font-bold shadow-2xl flex items-center justify-center transition-all duration-200 ease-out ${
          cursorVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
        }`}
        aria-hidden="true"
      >
        <span className="flex items-center gap-1.5">
          <span>View</span>
          <span className="text-base font-normal">↗</span>
        </span>
      </div>

      {/* Editorial Lookbook Search & Category Filter Bar */}
      <div className="pt-28 sm:pt-32 pb-6 border-b border-neutral-200 bg-white sticky top-0 z-30">
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <span
              className="absolute left-0 top-1/2 -translate-y-1/2 text-neutral-400 text-sm pointer-events-none"
              aria-hidden="true"
            >
              ⌕
            </span>
            <input
              type="search"
              maxLength={60}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value.replace(/[<>]/g, ""))}
              placeholder="Search formal, casual, ladies, fashion belts..."
              aria-label="Search leather belt categories and styles"
              className="w-full pl-6 pr-4 py-2 bg-transparent text-xs sm:text-sm font-sans text-neutral-900 placeholder:text-neutral-400 focus:outline-none border-b border-transparent focus:border-neutral-900 transition-colors"
            />
          </div>

          {/* Category Filter Pills + Direct Brief CTA */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`font-mono text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full transition-colors ${
                  activeCategory === "all"
                    ? "bg-neutral-950 text-white"
                    : "text-neutral-500 hover:text-neutral-950"
                }`}
              >
                All Categories (04)
              </button>
              {BELT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`font-mono text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full transition-colors ${
                    activeCategory === cat.id
                      ? "bg-neutral-950 text-white"
                      : "text-neutral-500 hover:text-neutral-950"
                  }`}
                >
                  {cat.headingLines.join(" ").replace(".", "")}
                </button>
              ))}
            </div>

            <TransitionLink
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-900 border-b border-neutral-900 pb-0.5 hover:opacity-70 transition-opacity"
            >
              <span>Request Catalogue</span>
              <span>↗</span>
            </TransitionLink>
          </div>
        </div>
      </div>

      {/* Alternating White & Greyish Category Sections */}
      {filteredSections.length === 0 ? (
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12 py-28 text-center">
          <p className="font-sans text-lg text-neutral-600">
            No belt styles matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("all");
            }}
            className="mt-4 font-mono text-xs uppercase tracking-wider underline text-neutral-950"
          >
            Reset lookbook filters
          </button>
        </div>
      ) : (
        filteredSections.map((category) => (
          <CategoryEditorialSection
            key={category.id}
            category={category}
            onHoverChange={setCursorVisible}
          />
        ))
      )}
    </div>
  );
}

/**
 * Individual Category Section with:
 * - Side-aligned index number (01), (02), (03), (04)
 * - Tight 3-card editorial cluster overlapping the headline
 * - Multi-box dynamic clip-path white text inversion across ALL 3 overlapping images
 * - Cursor opposite float + ScrollTrigger parallax
 * - Explore CTA linked directly to dedicated category page
 */
function CategoryEditorialSection({
  category,
  onHoverChange,
}: {
  category: BeltCategorySection;
  onHoverChange: (visible: boolean) => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const midCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const whiteTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const leftEl = leftCardRef.current;
    const midEl = midCardRef.current;
    const rightEl = rightCardRef.current;
    const whiteEl = whiteTextRef.current;

    if (!stage || !leftEl || !midEl || !rightEl || !whiteEl) return;

    function updateMultiClipMask() {
      if (!stage || !leftEl || !midEl || !rightEl || !whiteEl) return;
      const stageRect = stage.getBoundingClientRect();

      const getBox = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        return {
          l: Math.max(0, r.left - stageRect.left),
          t: Math.max(0, r.top - stageRect.top),
          r: Math.min(stageRect.width, r.right - stageRect.left),
          b: Math.min(stageRect.height, r.bottom - stageRect.top),
        };
      };

      const b1 = getBox(leftEl);
      const b2 = getBox(midEl);
      const b3 = getBox(rightEl);

      const poly = [
        `${b1.l}px ${b1.t}px`,
        `${b1.r}px ${b1.t}px`,
        `${b1.r}px ${b1.b}px`,
        `${b1.l}px ${b1.b}px`,
        `${b1.l}px ${b1.t}px`,
        `0px 0px`,
        `${b2.l}px ${b2.t}px`,
        `${b2.r}px ${b2.t}px`,
        `${b2.r}px ${b2.b}px`,
        `${b2.l}px ${b2.b}px`,
        `${b2.l}px ${b2.t}px`,
        `0px 0px`,
        `${b3.l}px ${b3.t}px`,
        `${b3.r}px ${b3.t}px`,
        `${b3.r}px ${b3.b}px`,
        `${b3.l}px ${b3.b}px`,
        `${b3.l}px ${b3.t}px`,
        `0px 0px`,
      ].join(", ");

      whiteEl.style.clipPath = `polygon(${poly})`;
    }

    const ctx = gsap.context(() => {
      gsap.to(leftEl, {
        y: -22,
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
          onUpdate: updateMultiClipMask,
        },
      });
      gsap.to(midEl, {
        y: -32,
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.4,
          onUpdate: updateMultiClipMask,
        },
      });
      gsap.to(rightEl, {
        y: -48,
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.7,
          onUpdate: updateMultiClipMask,
        },
      });
    }, stage);

    const xLeft = gsap.quickTo(leftEl, "x", { duration: 0.8, ease: "power2.out", onUpdate: updateMultiClipMask });
    const yLeft = gsap.quickTo(leftEl, "y", { duration: 0.8, ease: "power2.out", onUpdate: updateMultiClipMask });
    const xMid = gsap.quickTo(midEl, "x", { duration: 0.8, ease: "power2.out", onUpdate: updateMultiClipMask });
    const yMid = gsap.quickTo(midEl, "y", { duration: 0.8, ease: "power2.out", onUpdate: updateMultiClipMask });
    const xRight = gsap.quickTo(rightEl, "x", { duration: 0.8, ease: "power2.out", onUpdate: updateMultiClipMask });
    const yRight = gsap.quickTo(rightEl, "y", { duration: 0.8, ease: "power2.out", onUpdate: updateMultiClipMask });

    const onMouseMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      xLeft(normX * 26);
      yLeft(normY * 14);

      xMid(normX * 16);
      yMid(-normY * 18);

      xRight(-normX * 38);
      yRight(-normY * 18);
    };

    const onMouseLeave = () => {
      xLeft(0);
      yLeft(0);
      xMid(0);
      yMid(0);
      xRight(0);
      yRight(0);
      setTimeout(updateMultiClipMask, 800);
    };

    stage.addEventListener("mousemove", onMouseMove);
    stage.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("resize", updateMultiClipMask);

    const rafId = requestAnimationFrame(updateMultiClipMask);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
      stage.removeEventListener("mousemove", onMouseMove);
      stage.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", updateMultiClipMask);
    };
  }, []);

  const leftCard = category.cards[0];
  const midCard = category.cards[1];
  const rightCard = category.cards[2];

  const editorialHeadingClass =
    "font-sans font-bold text-4xl sm:text-6xl md:text-[6.5rem] lg:text-[8.5rem] xl:text-[9.25rem] tracking-[-0.04em] uppercase leading-[0.88]";

  const indexBadgeClass =
    "font-mono text-xs sm:text-sm tracking-widest font-medium pt-1.5 sm:pt-2.5 md:pt-4 shrink-0 select-none";

  return (
    <section
      id={category.id}
      className={`py-14 sm:py-20 md:py-24 border-t border-neutral-200 ${category.bgClass}`}
      aria-labelledby={`${category.id}-title`}
    >
      <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12 relative">
        {/* Tight 3-Image Layered Editorial Stage */}
        <div
          ref={stageRef}
          className="relative min-h-[460px] sm:min-h-[580px] md:min-h-[640px] lg:min-h-[700px] mb-10 sm:mb-12"
        >
          {/* 1. Base Static Black Headline with Side Index Number */}
          <div className="absolute inset-x-0 top-0 z-10 pointer-events-none select-none flex items-start gap-3 sm:gap-5 md:gap-7">
            <span className={`${indexBadgeClass} text-neutral-400`}>{category.index}</span>
            <h2 id={`${category.id}-title`} className={`${editorialHeadingClass} text-neutral-950`}>
              {category.headingLines[0]} <br />
              {category.headingLines[1]}
            </h2>
          </div>

          {/* 2. LEFT CARD — Close & Overlapping Bottom-Left of Line 2 */}
          <div
            ref={leftCardRef}
            onMouseEnter={() => onHoverChange(true)}
            onMouseLeave={() => onHoverChange(false)}
            className="absolute left-[4%] sm:left-[8%] top-[23%] sm:top-[22%] w-[45%] sm:w-[24%] md:w-[22.5%] z-20 cursor-none group transition-transform will-change-transform"
          >
            <TransitionLink href={category.categoryHref} className="block">
              <div className="relative aspect-[3/3.65] rounded-sm overflow-hidden bg-neutral-200 shadow-lg">
                <Image
                  src={leftCard.image}
                  alt={`${leftCard.title} — ${leftCard.spec}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 45vw, 23vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-2.5">
                <p className="font-sans font-semibold text-xs sm:text-[13px] text-neutral-950">
                  {leftCard.title}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 mt-0.5">
                  {leftCard.code} &bull; {leftCard.spec}
                </p>
              </div>
            </TransitionLink>
          </div>

          {/* 3. MIDDLE CARD — Close Next to Left Card & Overlapping Bottom-Center of Line 2 */}
          <div
            ref={midCardRef}
            onMouseEnter={() => onHoverChange(true)}
            onMouseLeave={() => onHoverChange(false)}
            className="hidden sm:block absolute left-[34%] md:left-[33%] top-[27%] md:top-[28%] w-[24%] md:w-[22%] z-20 cursor-none group transition-transform will-change-transform"
          >
            <TransitionLink href={category.categoryHref} className="block">
              <div className="relative aspect-[3/3.55] rounded-sm overflow-hidden bg-neutral-200 shadow-lg">
                <Image
                  src={midCard.image}
                  alt={`${midCard.title} — ${midCard.spec}`}
                  fill
                  loading="lazy"
                  sizes="23vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-2.5">
                <p className="font-sans font-semibold text-xs sm:text-[13px] text-neutral-950">
                  {midCard.title}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 mt-0.5">
                  {midCard.code} &bull; {midCard.spec}
                </p>
              </div>
            </TransitionLink>
          </div>

          {/* 4. RIGHT TALL CARD — Close Next to Mid Card & Overlapping Right End of Both Lines */}
          <div
            ref={rightCardRef}
            onMouseEnter={() => onHoverChange(true)}
            onMouseLeave={() => onHoverChange(false)}
            className="absolute right-[2%] sm:right-[6%] md:right-[8%] top-0 w-[47%] sm:w-[34%] md:w-[33%] lg:w-[32%] z-20 cursor-none group transition-transform will-change-transform"
          >
            <TransitionLink href={category.categoryHref} className="block">
              <div className="relative aspect-[3/3.9] rounded-sm overflow-hidden bg-neutral-900 shadow-xl">
                <Image
                  src={rightCard.image}
                  alt={`${rightCard.title} — ${rightCard.spec}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 48vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-2.5 text-right">
                <p className="font-sans font-semibold text-xs sm:text-[13px] text-neutral-950">
                  {rightCard.title}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 mt-0.5">
                  {rightCard.code} &bull; {rightCard.spec}
                </p>
              </div>
            </TransitionLink>
          </div>

          {/* 5. Dynamic Multi-Image Inverted White Text Layer */}
          <div
            ref={whiteTextRef}
            className="absolute inset-x-0 top-0 z-30 pointer-events-none select-none transition-[clip-path] duration-75 ease-out flex items-start gap-3 sm:gap-5 md:gap-7"
            style={{ clipPath: "polygon(0 0, 0 0, 0 0, 0 0)" }}
            aria-hidden="true"
          >
            <span className={`${indexBadgeClass} text-white/70`}>{category.index}</span>
            <h2 className={`${editorialHeadingClass} text-white`}>
              {category.headingLines[0]} <br />
              {category.headingLines[1]}
            </h2>
          </div>
        </div>

        {/* Category Spec & Wholesale Action Strip */}
        <div className="border-t border-neutral-200 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed max-w-2xl">
            {category.summary}
          </p>

          <div className="flex flex-wrap items-center gap-6 sm:gap-10 shrink-0">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 block">
                HIDE GAUGE
              </span>
              <span className="font-sans font-semibold text-xs sm:text-sm text-neutral-950">
                {category.thickness}
              </span>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 block">
                STANDARD MOQ
              </span>
              <span className="font-sans font-semibold text-xs sm:text-sm text-neutral-950">
                {category.moq}
              </span>
            </div>

            <TransitionLink
              href={category.categoryHref}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-950 border-b border-neutral-950 pb-1 hover:gap-3 transition-all"
            >
              <span>Explore {category.headingLines.join(" ").replace(".", "")}</span>
              <span>↗</span>
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}