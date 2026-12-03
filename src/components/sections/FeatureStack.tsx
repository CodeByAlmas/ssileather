"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TransitionLink } from "@/components/motion/TransitionProvider";

gsap.registerPlugin(ScrollTrigger);

// Apni images public/editorial/ folder me rakh kar neeche paths update kar sakte hain
const EDITORIAL_IMAGES = {
  // Section 02 Images
  craft: "/editorial/craft.jpg",
  model: "/editorial/model.jpg",

  // Section 03 Images (3-Image Factory Layout)
  factoryFloor: "/editorial/factory-floor.jpg",
  stitching: "/editorial/stitching.jpg",
  facade: "/editorial/facade.jpg",

  // Section 04 Images (Leather Hide Storage + Infrastructure)
  materials: "/editorial/materials.jpg",
  solarRoof: "/editorial/solar-roof.jpg",
};

// Apni 6 certification images public/certifications/ folder me in naamon se save karein
const CERTIFICATIONS = [
  {
    name: "EU REACH Compliant",
    label: "EU REACH & Chemical Safety Compliant",
    src: "/certifications/reach-compliant.png",
    width: 120,
    height: 96,
  },
  {
    name: "ISO 9001 Certified",
    label: "ISO 9001 Quality Management System",
    src: "/certifications/iso-9001.png",
    width: 112,
    height: 112,
  },
  {
    name: "ISO 14001 Certified",
    label: "ISO 14001 Environmental Management",
    src: "/certifications/iso-14001.png",
    width: 112,
    height: 112,
  },
  {
    name: "Leather Working Group",
    label: "LWG-Aligned Tannery Sourcing",
    src: "/certifications/lwg-logo.png",
    width: 156,
    height: 84,
  },
  {
    name: "MSME ZED Certification",
    label: "Zero Defect Zero Effect Certified",
    src: "/certifications/zed-logo.png",
    width: 112,
    height: 112,
  },
  {
    name: "MSME Government of India",
    label: "Registered MSME Export Enterprise",
    src: "/certifications/msme-certificate.png",
    width: 112,
    height: 112,
  },
] as const;

/**
 * Helper to generate a multi-box polygon clip-path so ANY floating image
 * overlapping the headline turns those exact letters pure white.
 */
function buildMultiBoxPolygon(stage: HTMLElement, elements: (HTMLElement | null)[]) {
  const stageRect = stage.getBoundingClientRect();
  const segments: string[] = [];

  for (const el of elements) {
    if (!el) continue;
    const r = el.getBoundingClientRect();
    const l = Math.max(0, r.left - stageRect.left);
    const t = Math.max(0, r.top - stageRect.top);
    const right = Math.min(stageRect.width, r.right - stageRect.left);
    const b = Math.min(stageRect.height, r.bottom - stageRect.top);

    segments.push(
      `${l}px ${t}px`,
      `${right}px ${t}px`,
      `${right}px ${b}px`,
      `${l}px ${b}px`,
      `${l}px ${t}px`,
      `0px 0px`
    );
  }

  return segments.length > 0 ? `polygon(${segments.join(", ")})` : "polygon(0 0, 0 0, 0 0, 0 0)";
}

export default function FeatureStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorVisible, setCursorVisible] = useState(false);

  // Section 02 Refs
  const stage02Ref = useRef<HTMLDivElement>(null);
  const s2LeftImgRef = useRef<HTMLDivElement>(null);
  const s2RightImgRef = useRef<HTMLDivElement>(null);
  const s2WhiteTextRef = useRef<HTMLDivElement>(null);

  // Section 03 Refs & Counters
  const stage03Ref = useRef<HTMLDivElement>(null);
  const s3TopRightImgRef = useRef<HTMLDivElement>(null);
  const s3BottomLeftImgRef = useRef<HTMLDivElement>(null);
  const s3BottomMidImgRef = useRef<HTMLDivElement>(null);
  const s3WhiteTextRef = useRef<HTMLDivElement>(null);
  const metricsRowRef = useRef<HTMLDivElement>(null);
  const capacityCountRef = useRef<HTMLSpanElement>(null);
  const qcCountRef = useRef<HTMLSpanElement>(null);

  // Section 04 Refs
  const stage04Ref = useRef<HTMLDivElement>(null);
  const s4LeftImgRef = useRef<HTMLDivElement>(null);
  const s4RightImgRef = useRef<HTMLDivElement>(null);
  const s4WhiteTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // SECTION 02 Multi-Image Clip Updater
    const s2Stage = stage02Ref.current;
    const s2Left = s2LeftImgRef.current;
    const s2Right = s2RightImgRef.current;
    const s2White = s2WhiteTextRef.current;

    function updateS2ClipMask() {
      if (!s2Stage || !s2White) return;
      s2White.style.clipPath = buildMultiBoxPolygon(s2Stage, [s2Left, s2Right]);
    }

    // SECTION 03 Multi-Image Clip Updater
    const s3Stage = stage03Ref.current;
    const s3TopRight = s3TopRightImgRef.current;
    const s3BottomLeft = s3BottomLeftImgRef.current;
    const s3BottomMid = s3BottomMidImgRef.current;
    const s3White = s3WhiteTextRef.current;

    function updateS3ClipMask() {
      if (!s3Stage || !s3White) return;
      s3White.style.clipPath = buildMultiBoxPolygon(s3Stage, [
        s3TopRight,
        s3BottomLeft,
        s3BottomMid,
      ]);
    }

    // SECTION 04 Multi-Image Clip Updater
    const s4Stage = stage04Ref.current;
    const s4Left = s4LeftImgRef.current;
    const s4Right = s4RightImgRef.current;
    const s4White = s4WhiteTextRef.current;

    function updateS4ClipMask() {
      if (!s4Stage || !s4White) return;
      s4White.style.clipPath = buildMultiBoxPolygon(s4Stage, [s4Left, s4Right]);
    }

    // Parallax & Count-Up ScrollTrigger Context
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Gentle mobile parallax so staggered images never collide on small screens
      mm.add("(max-width: 639px)", () => {
        if (s2Left && s2Right && s2Stage) {
          gsap.to(s2Left, {
            y: -10,
            ease: "none",
            scrollTrigger: {
              trigger: s2Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
              onUpdate: updateS2ClipMask,
            },
          });
          gsap.to(s2Right, {
            y: -16,
            ease: "none",
            scrollTrigger: {
              trigger: s2Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.3,
              onUpdate: updateS2ClipMask,
            },
          });
        }

        if (s3Stage && s3TopRight && s3BottomLeft && s3BottomMid) {
          gsap.to(s3TopRight, {
            y: -14,
            ease: "none",
            scrollTrigger: {
              trigger: s3Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
              onUpdate: updateS3ClipMask,
            },
          });
          gsap.to(s3BottomLeft, {
            y: -10,
            ease: "none",
            scrollTrigger: {
              trigger: s3Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
              onUpdate: updateS3ClipMask,
            },
          });
          gsap.to(s3BottomMid, {
            y: -8,
            ease: "none",
            scrollTrigger: {
              trigger: s3Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
              onUpdate: updateS3ClipMask,
            },
          });
        }

        if (s4Left && s4Right && s4Stage) {
          gsap.to(s4Left, {
            y: -10,
            ease: "none",
            scrollTrigger: {
              trigger: s4Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
              onUpdate: updateS4ClipMask,
            },
          });
          gsap.to(s4Right, {
            y: -16,
            ease: "none",
            scrollTrigger: {
              trigger: s4Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.3,
              onUpdate: updateS4ClipMask,
            },
          });
        }
      });

      // Full Desktop & Tablet Parallax
      mm.add("(min-width: 640px)", () => {
        if (s2Left && s2Right && s2Stage) {
          gsap.to(s2Left, {
            y: -26,
            ease: "none",
            scrollTrigger: {
              trigger: s2Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
              onUpdate: updateS2ClipMask,
            },
          });
          gsap.to(s2Right, {
            y: -50,
            ease: "none",
            scrollTrigger: {
              trigger: s2Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.6,
              onUpdate: updateS2ClipMask,
            },
          });
        }

        if (s3Stage && s3TopRight && s3BottomLeft && s3BottomMid) {
          gsap.to(s3TopRight, {
            y: -45,
            ease: "none",
            scrollTrigger: {
              trigger: s3Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
              onUpdate: updateS3ClipMask,
            },
          });
          gsap.to(s3BottomLeft, {
            y: -28,
            ease: "none",
            scrollTrigger: {
              trigger: s3Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
              onUpdate: updateS3ClipMask,
            },
          });
          gsap.to(s3BottomMid, {
            y: -20,
            ease: "none",
            scrollTrigger: {
              trigger: s3Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.4,
              onUpdate: updateS3ClipMask,
            },
          });
        }

        if (s4Left && s4Right && s4Stage) {
          gsap.to(s4Left, {
            y: -26,
            ease: "none",
            scrollTrigger: {
              trigger: s4Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
              onUpdate: updateS4ClipMask,
            },
          });
          gsap.to(s4Right, {
            y: -50,
            ease: "none",
            scrollTrigger: {
              trigger: s4Stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.6,
              onUpdate: updateS4ClipMask,
            },
          });
        }
      });

      // Metrics Count-Up from 0 on scroll into view
      if (metricsRowRef.current) {
        const capObj = { val: 0 };
        const qcObj = { val: 0 };

        gsap.to(capObj, {
          val: 50000,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: metricsRowRef.current,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            if (capacityCountRef.current) {
              capacityCountRef.current.textContent = `${Math.round(capObj.val).toLocaleString("en-US")}+`;
            }
          },
        });

        gsap.to(qcObj, {
          val: 100,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: metricsRowRef.current,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            if (qcCountRef.current) {
              qcCountRef.current.textContent = `${Math.round(qcObj.val)}%`;
            }
          },
        });
      }
    });

    // Cursor Float Tweens for S2
    const xQuickS2Left = s2Left ? gsap.quickTo(s2Left, "x", { duration: 0.8, ease: "power2.out", onUpdate: updateS2ClipMask }) : null;
    const yQuickS2Left = s2Left ? gsap.quickTo(s2Left, "y", { duration: 0.8, ease: "power2.out", onUpdate: updateS2ClipMask }) : null;
    const xQuickS2Right = s2Right ? gsap.quickTo(s2Right, "x", { duration: 0.8, ease: "power2.out", onUpdate: updateS2ClipMask }) : null;
    const yQuickS2Right = s2Right ? gsap.quickTo(s2Right, "y", { duration: 0.8, ease: "power2.out", onUpdate: updateS2ClipMask }) : null;

    // Cursor Float Tweens for S3
    const xQuickS3TopRight = s3TopRight ? gsap.quickTo(s3TopRight, "x", { duration: 0.8, ease: "power2.out", onUpdate: updateS3ClipMask }) : null;
    const yQuickS3TopRight = s3TopRight ? gsap.quickTo(s3TopRight, "y", { duration: 0.8, ease: "power2.out", onUpdate: updateS3ClipMask }) : null;
    const xQuickS3BottomLeft = s3BottomLeft ? gsap.quickTo(s3BottomLeft, "x", { duration: 0.8, ease: "power2.out", onUpdate: updateS3ClipMask }) : null;
    const yQuickS3BottomLeft = s3BottomLeft ? gsap.quickTo(s3BottomLeft, "y", { duration: 0.8, ease: "power2.out", onUpdate: updateS3ClipMask }) : null;
    const xQuickS3BottomMid = s3BottomMid ? gsap.quickTo(s3BottomMid, "x", { duration: 0.8, ease: "power2.out", onUpdate: updateS3ClipMask }) : null;
    const yQuickS3BottomMid = s3BottomMid ? gsap.quickTo(s3BottomMid, "y", { duration: 0.8, ease: "power2.out", onUpdate: updateS3ClipMask }) : null;

    // Cursor Float Tweens for S4
    const xQuickS4Left = s4Left ? gsap.quickTo(s4Left, "x", { duration: 0.8, ease: "power2.out", onUpdate: updateS4ClipMask }) : null;
    const yQuickS4Left = s4Left ? gsap.quickTo(s4Left, "y", { duration: 0.8, ease: "power2.out", onUpdate: updateS4ClipMask }) : null;
    const xQuickS4Right = s4Right ? gsap.quickTo(s4Right, "x", { duration: 0.8, ease: "power2.out", onUpdate: updateS4ClipMask }) : null;
    const yQuickS4Right = s4Right ? gsap.quickTo(s4Right, "y", { duration: 0.8, ease: "power2.out", onUpdate: updateS4ClipMask }) : null;

    const onS2MouseMove = (e: MouseEvent) => {
      if (!s2Stage || window.innerWidth < 640) return;
      const rect = s2Stage.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      xQuickS2Left?.(normX * 36);
      yQuickS2Left?.(normY * 18);
      xQuickS2Right?.(-normX * 45);
      yQuickS2Right?.(-normY * 22);
    };

    const onS2MouseLeave = () => {
      xQuickS2Left?.(0);
      yQuickS2Left?.(0);
      xQuickS2Right?.(0);
      yQuickS2Right?.(0);
      setTimeout(updateS2ClipMask, 800);
    };

    const onS3MouseMove = (e: MouseEvent) => {
      if (!s3Stage || window.innerWidth < 640) return;
      const rect = s3Stage.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      xQuickS3TopRight?.(-normX * 42);
      yQuickS3TopRight?.(-normY * 18);
      xQuickS3BottomLeft?.(normX * 30);
      yQuickS3BottomLeft?.(normY * 15);
      xQuickS3BottomMid?.(normX * 20);
      yQuickS3BottomMid?.(normY * 12);
    };

    const onS3MouseLeave = () => {
      xQuickS3TopRight?.(0);
      yQuickS3TopRight?.(0);
      xQuickS3BottomLeft?.(0);
      yQuickS3BottomLeft?.(0);
      xQuickS3BottomMid?.(0);
      yQuickS3BottomMid?.(0);
      setTimeout(updateS3ClipMask, 800);
    };

    const onS4MouseMove = (e: MouseEvent) => {
      if (!s4Stage || window.innerWidth < 640) return;
      const rect = s4Stage.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      xQuickS4Left?.(normX * 36);
      yQuickS4Left?.(normY * 18);
      xQuickS4Right?.(-normX * 45);
      yQuickS4Right?.(-normY * 22);
    };

    const onS4MouseLeave = () => {
      xQuickS4Left?.(0);
      yQuickS4Left?.(0);
      xQuickS4Right?.(0);
      yQuickS4Right?.(0);
      setTimeout(updateS4ClipMask, 800);
    };

    s2Stage?.addEventListener("mousemove", onS2MouseMove);
    s2Stage?.addEventListener("mouseleave", onS2MouseLeave);
    s3Stage?.addEventListener("mousemove", onS3MouseMove);
    s3Stage?.addEventListener("mouseleave", onS3MouseLeave);
    s4Stage?.addEventListener("mousemove", onS4MouseMove);
    s4Stage?.addEventListener("mouseleave", onS4MouseLeave);

    const onResize = () => {
      updateS2ClipMask();
      updateS3ClipMask();
      updateS4ClipMask();
    };
    window.addEventListener("resize", onResize);

    const rafId = requestAnimationFrame(() => {
      updateS2ClipMask();
      updateS3ClipMask();
      updateS4ClipMask();
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
      window.removeEventListener("resize", onResize);
      s2Stage?.removeEventListener("mousemove", onS2MouseMove);
      s2Stage?.removeEventListener("mouseleave", onS2MouseLeave);
      s3Stage?.removeEventListener("mousemove", onS3MouseMove);
      s3Stage?.removeEventListener("mouseleave", onS3MouseLeave);
      s4Stage?.removeEventListener("mousemove", onS4MouseMove);
      s4Stage?.removeEventListener("mouseleave", onS4MouseLeave);
    };
  }, []);

  const handleMouseMoveCursor = (e: React.MouseEvent) => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1,
      ease: "power2.out",
    });
  };

  // Balanced editorial weight + exact width to intersect right & lower images cleanly
  const editorialHeadingClass =
    "font-sans font-bold text-[1.95rem] xs:text-[2.15rem] sm:text-6xl md:text-[6.5rem] lg:text-[8.5rem] xl:text-[9.25rem] tracking-[-0.04em] uppercase leading-[0.88]";

  // Side-aligned section index badge matching Banox editorial layout
  const indexBadgeClass =
    "font-mono text-[11px] sm:text-sm tracking-widest font-medium pt-1 sm:pt-2.5 md:pt-4 shrink-0 select-none";

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMoveCursor}
      className={`bg-[#F8F7F4] text-neutral-900 overflow-hidden relative select-none ${
        cursorVisible ? "cursor-none" : ""
      }`}
    >
      {/* Enlarged Custom Magnetic "View ↗" Circle Badge */}
      <div
        ref={cursorRef}
        className={`hidden sm:flex fixed top-0 left-0 pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-white text-black font-sans text-xs font-bold shadow-2xl items-center justify-center transition-all duration-200 ease-out ${
          cursorVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
        }`}
        aria-hidden="true"
      >
        <span className="flex items-center gap-1.5">
          <span>View</span>
          <span className="text-base font-normal">↗</span>
        </span>
      </div>

      {/* ========================================================
          { 02 } SKETCH TO STATEMENT (Greyish Off-White: bg-[#F8F7F4])
         ======================================================== */}
      <section
        className="py-12 sm:py-24 md:py-28 border-t border-neutral-200 bg-[#F8F7F4]"
        aria-labelledby="sketch-statement-title"
      >
        <div className="max-w-[1560px] mx-auto px-5 sm:px-8 md:px-12 relative">
          {/* Staggered Lookbook-Style Editorial Stage on Mobile & Desktop */}
          <div
            ref={stage02Ref}
            className="relative min-h-[340px] sm:min-h-[580px] md:min-h-[640px] lg:min-h-[700px] mb-6 sm:mb-12"
          >
            {/* Base Static Black Headline with Side Number (02) */}
            <div className="absolute inset-x-0 top-1 sm:top-0 z-10 pointer-events-none select-none flex items-start gap-2 sm:gap-5 md:gap-7">
              <span className={`${indexBadgeClass} text-neutral-400`}>(02)</span>
              <h2 id="sketch-statement-title" className={`${editorialHeadingClass} text-neutral-950`}>
                SKETCH TO <br />
                STATEMENT.
              </h2>
            </div>

            {/* Left Lower Image (Clean Left Column with Gap Below Heading) */}
            <div
              ref={s2LeftImgRef}
              onMouseEnter={() => setCursorVisible(true)}
              onMouseLeave={() => setCursorVisible(false)}
              className="absolute left-0 sm:left-[8%] top-[28%] sm:top-[23%] w-[47%] sm:w-[38%] md:w-[33%] z-20 sm:cursor-none group transition-transform will-change-transform"
            >
              <div className="relative aspect-[4/3.4] sm:aspect-[4/3] rounded-sm overflow-hidden bg-neutral-200 shadow-md sm:shadow-lg">
                <Image
                  src={EDITORIAL_IMAGES.craft}
                  alt="In-house belt pattern development at SS International Kanpur"
                  fill
                  sizes="(max-width: 640px) 47vw, (max-width: 768px) 38vw, 35vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-2 font-mono text-[8.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-neutral-500 font-medium leading-snug">
                IN-HOUSE DEVELOPMENT &bull; KANPUR, INDIA
              </p>
            </div>

            {/* Right Tall Image (Overlaps Right End of Headline) */}
            <div
              ref={s2RightImgRef}
              onMouseEnter={() => setCursorVisible(true)}
              onMouseLeave={() => setCursorVisible(false)}
              className="absolute right-0 sm:right-[6%] md:right-[8%] top-0 w-[47%] sm:w-[40%] md:w-[37%] lg:w-[36%] z-20 sm:cursor-none group transition-transform will-change-transform"
            >
              <div className="relative aspect-[3.4/4] sm:aspect-[3.5/4] rounded-sm overflow-hidden bg-neutral-900 shadow-lg sm:shadow-xl">
                <Image
                  src={EDITORIAL_IMAGES.model}
                  alt="Export-grade leather belts and accessories by SS International"
                  fill
                  priority
                  sizes="(max-width: 640px) 47vw, (max-width: 768px) 40vw, 38vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-2 font-mono text-[8.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-neutral-500 sm:text-neutral-400 text-right leading-snug">
                Production-Ready Sampling // Global Export
              </p>
            </div>

            {/* Dynamic Multi-Image Inverted White Text Layer */}
            <div
              ref={s2WhiteTextRef}
              className="absolute inset-x-0 top-1 sm:top-0 z-30 pointer-events-none select-none transition-[clip-path] duration-75 ease-out flex items-start gap-2 sm:gap-5 md:gap-7"
              style={{ clipPath: "polygon(0 0, 0 0, 0 0, 0 0)" }}
              aria-hidden="true"
            >
              <span className={`${indexBadgeClass} text-white/70`}>(02)</span>
              <h2 className={`${editorialHeadingClass} text-white`}>
                SKETCH TO <br />
                STATEMENT.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-10 border-t border-neutral-200 pt-8 sm:pt-10">
            <div className="space-y-2">
              <span className="font-mono text-xs text-neutral-400 block font-semibold">01</span>
              <h4 className="font-bold uppercase text-base sm:text-lg text-neutral-900 tracking-tight">
                Brief &amp; seasonal development.
              </h4>
              <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed">
                Share your hand-drawn concepts, target price points, strap widths, and hardware specifications for private-label or wholesale runs.
              </p>
            </div>

            <div className="space-y-2">
              <span className="font-mono text-xs text-neutral-400 block font-semibold">02</span>
              <h4 className="font-bold uppercase text-base sm:text-lg text-neutral-900 tracking-tight">
                Bespoke silhouettes &amp; craft.
              </h4>
              <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed">
                Hand-stitched Polo belts with vibrant threads, clean formal Profile belts, Reversible styles, Western stamped straps, and durable pet collars.
              </p>
            </div>

            <div className="space-y-2">
              <span className="font-mono text-xs text-neutral-400 block font-semibold">03</span>
              <h4 className="font-bold uppercase text-base sm:text-lg text-neutral-900 tracking-tight">
                Production-ready samples.
              </h4>
              <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed">
                Our Kanpur team converts concepts into sample belts using hides from our own facilities, moving smoothly into bulk with clear FOB/CIF terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          { 03 } CRAFTED WITH CARE (Pure White Background: bg-white)
         ======================================================== */}
      <section
        className="py-12 sm:py-24 md:py-28 border-t border-neutral-200 bg-white"
        aria-labelledby="crafted-precision-title"
      >
        <div className="max-w-[1560px] mx-auto px-5 sm:px-8 md:px-12 relative">
          {/* Tight 3-Image Staggered Editorial Stage (Non-overlapping on Mobile) */}
          <div
            ref={stage03Ref}
            className="relative min-h-[410px] sm:min-h-[680px] lg:min-h-[780px] mb-6 sm:mb-12"
          >
            {/* Base Static Black Headline with Side Number (03) */}
            <div className="absolute inset-x-0 top-1 sm:top-0 z-10 pointer-events-none select-none flex items-start gap-2 sm:gap-5 md:gap-7">
              <span className={`${indexBadgeClass} text-neutral-400`}>(03)</span>
              <h2 id="crafted-precision-title" className={`${editorialHeadingClass} text-neutral-950`}>
                CRAFTED <br />
                WITH CARE.
              </h2>
            </div>

            {/* IMAGE 1: Top-Right Factory Floor */}
            <div
              ref={s3TopRightImgRef}
              onMouseEnter={() => setCursorVisible(true)}
              onMouseLeave={() => setCursorVisible(false)}
              className="absolute right-0 sm:right-[6%] md:right-[8%] top-0 w-[47%] sm:w-[44%] md:w-[41%] lg:w-[39%] z-20 sm:cursor-none group transition-transform will-change-transform"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/10] rounded-sm overflow-hidden bg-neutral-900 shadow-lg sm:shadow-xl">
                <Image
                  src={EDITORIAL_IMAGES.factoryFloor}
                  alt="SS International leather belt production floor in Kanpur"
                  fill
                  priority
                  sizes="(max-width: 640px) 47vw, (max-width: 768px) 44vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-2 font-mono text-[8.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-neutral-500 sm:text-neutral-400 text-right leading-snug">
                KANPUR, INDIA &bull; Our People. Our Process. Our Pride.
              </p>
            </div>

            {/* IMAGE 2: Bottom-Left Artisan Stitching */}
            <div
              ref={s3BottomLeftImgRef}
              onMouseEnter={() => setCursorVisible(true)}
              onMouseLeave={() => setCursorVisible(false)}
              className="absolute left-0 sm:left-[8%] top-[27%] sm:top-[25%] w-[47%] sm:w-[36%] md:w-[32%] z-20 sm:cursor-none group transition-transform will-change-transform"
            >
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden bg-neutral-200 shadow-md sm:shadow-lg">
                <Image
                  src={EDITORIAL_IMAGES.stitching}
                  alt="Precision belt cutting, stitching, finishing and polishing"
                  fill
                  sizes="(max-width: 640px) 47vw, (max-width: 768px) 36vw, 34vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-2 font-mono text-[8.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-neutral-500 font-medium leading-snug">
                CUTTING TO POLISHING &bull; Attention to every detail
              </p>
            </div>

            {/* IMAGE 3: Bottom-Right Facility Facade */}
            <div
              ref={s3BottomMidImgRef}
              onMouseEnter={() => setCursorVisible(true)}
              onMouseLeave={() => setCursorVisible(false)}
              className="absolute right-0 left-auto sm:left-[46%] md:left-[49%] sm:right-auto bottom-0 w-[47%] sm:w-[40%] md:w-[36%] z-20 sm:cursor-none group transition-transform will-change-transform"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/10] rounded-sm overflow-hidden bg-neutral-200 shadow-md sm:shadow-lg">
                <Image
                  src={EDITORIAL_IMAGES.facade}
                  alt="SS International manufacturing facility in Kanpur"
                  fill
                  sizes="(max-width: 640px) 47vw, (max-width: 768px) 40vw, 38vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-2 font-mono text-[8.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-neutral-500 font-medium text-right sm:text-left leading-snug">
                HERITAGE MEETS SCALE &bull; Own raw processing &amp; assembly
              </p>
            </div>

            {/* Dynamic Multi-Image Inverted White Text Layer */}
            <div
              ref={s3WhiteTextRef}
              className="absolute inset-x-0 top-1 sm:top-0 z-30 pointer-events-none select-none transition-[clip-path] duration-75 ease-out flex items-start gap-2 sm:gap-5 md:gap-7"
              style={{ clipPath: "polygon(0 0, 0 0, 0 0, 0 0)" }}
              aria-hidden="true"
            >
              <span className={`${indexBadgeClass} text-white/70`}>(03)</span>
              <h2 className={`${editorialHeadingClass} text-white`}>
                CRAFTED <br />
                WITH CARE.
              </h2>
            </div>
          </div>

          {/* Count-Up Metrics Grid (Starts from 0 on scroll) */}
          <div
            ref={metricsRowRef}
            className="grid grid-cols-1 sm:grid-cols-3 gap-7 sm:gap-8 border-t border-neutral-200 pt-8 sm:pt-10 items-baseline"
          >
            <div>
              <span
                ref={capacityCountRef}
                className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl text-neutral-950 block tracking-tight tabular-nums"
              >
                0+
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 mt-2 block font-medium">
                MONTHLY EXPORT-READY BELT CAPACITY
              </span>
            </div>

            <div>
              <span
                ref={qcCountRef}
                className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl text-neutral-950 block tracking-tight tabular-nums"
              >
                0%
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 mt-2 block font-medium">
                IN-HOUSE LEATHER PROCESSING &amp; QC
              </span>
            </div>

            <div>
              <span className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl text-neutral-950 block tracking-tight">
                FOB / CIF
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 mt-2 block font-medium">
                STABLE PRICING &amp; TIMELY GLOBAL DISPATCH
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          { 04 } BUILT ON INTEGRITY (Greyish Off-White: bg-[#F8F7F4])
         ======================================================== */}
      <section
        id="compliance"
        className="py-12 sm:py-24 md:py-28 border-t border-neutral-200 bg-[#F8F7F4]"
        aria-labelledby="built-integrity-title"
        itemScope
        itemType="https://schema.org/Organization"
      >
        <meta itemProp="name" content="SS International" />
        <meta itemProp="url" content="https://www.ssileather.com" />
        <meta
          itemProp="knowsAbout"
          content="EU REACH Compliant Leather, ISO 9001 Quality Management, ISO 14001 Environmental Management, Leather Working Group Sourcing, MSME ZED Certified Manufacturing"
        />
        <div
          itemProp="address"
          itemScope
          itemType="https://schema.org/PostalAddress"
          className="hidden"
        >
          <meta itemProp="addressLocality" content="Kanpur" />
          <meta itemProp="addressRegion" content="Uttar Pradesh" />
          <meta itemProp="addressCountry" content="IN" />
        </div>

        <div className="max-w-[1560px] mx-auto px-5 sm:px-8 md:px-12 relative">
          {/* Staggered Lookbook-Style Editorial Stage on Mobile & Desktop */}
          <div
            ref={stage04Ref}
            className="relative min-h-[340px] sm:min-h-[580px] md:min-h-[640px] lg:min-h-[700px] mb-6 sm:mb-12"
          >
            {/* 1. Base Static Black Headline with Side Number (04) */}
            <div className="absolute inset-x-0 top-1 sm:top-0 z-10 pointer-events-none select-none flex items-start gap-2 sm:gap-5 md:gap-7">
              <span className={`${indexBadgeClass} text-neutral-400`}>(04)</span>
              <h2 id="built-integrity-title" className={`${editorialHeadingClass} text-neutral-950`}>
                BUILT ON <br />
                INTEGRITY.
              </h2>
            </div>

            {/* 2. Left Lower Image (Clean Left Column with Gap Below Heading) */}
            <div
              ref={s4LeftImgRef}
              onMouseEnter={() => setCursorVisible(true)}
              onMouseLeave={() => setCursorVisible(false)}
              className="absolute left-0 sm:left-[8%] top-[28%] sm:top-[23%] w-[47%] sm:w-[38%] md:w-[33%] z-20 sm:cursor-none group transition-transform will-change-transform"
            >
              <div className="relative aspect-[4/3.4] sm:aspect-[4/3] rounded-sm overflow-hidden bg-neutral-200 shadow-md sm:shadow-lg">
                <Image
                  src={EDITORIAL_IMAGES.materials}
                  alt="REACH-compliant genuine leather hides sorted at SS International"
                  fill
                  sizes="(max-width: 640px) 47vw, (max-width: 768px) 38vw, 35vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-2 font-mono text-[8.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-neutral-500 font-medium leading-snug">
                CONSISTENT LEATHER QUALITY &bull; REACH-compliant hides
              </p>
            </div>

            {/* 3. Right Tall Image (Overlaps Right End of Headline) */}
            <div
              ref={s4RightImgRef}
              onMouseEnter={() => setCursorVisible(true)}
              onMouseLeave={() => setCursorVisible(false)}
              className="absolute right-0 sm:right-[6%] md:right-[8%] top-0 w-[47%] sm:w-[40%] md:w-[37%] lg:w-[36%] z-20 sm:cursor-none group transition-transform will-change-transform"
            >
              <div className="relative aspect-[3.4/4] sm:aspect-[3.5/4] rounded-sm overflow-hidden bg-neutral-900 shadow-lg sm:shadow-xl">
                <Image
                  src={EDITORIAL_IMAGES.solarRoof}
                  alt="Responsible manufacturing infrastructure at SS International Kanpur"
                  fill
                  sizes="(max-width: 640px) 47vw, (max-width: 768px) 40vw, 38vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-2 font-mono text-[8.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-neutral-500 text-right font-medium leading-snug">
                RESPONSIBLE PRODUCTION &bull; Global compliance standards
              </p>
            </div>

            {/* 4. Dynamic Multi-Image Inverted White Text Layer */}
            <div
              ref={s4WhiteTextRef}
              className="absolute inset-x-0 top-1 sm:top-0 z-30 pointer-events-none select-none transition-[clip-path] duration-75 ease-out flex items-start gap-2 sm:gap-5 md:gap-7"
              style={{ clipPath: "polygon(0 0, 0 0, 0 0, 0 0)" }}
              aria-hidden="true"
            >
              <span className={`${indexBadgeClass} text-white/70`}>(04)</span>
              <h2 className={`${editorialHeadingClass} text-white`}>
                BUILT ON <br />
                INTEGRITY.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-10 border-t border-neutral-200 pt-8 sm:pt-10 mb-12 sm:mb-14">
            <div className="space-y-2">
              <span className="font-mono text-xs text-neutral-400 block font-semibold">01</span>
              <h4 className="font-bold text-lg sm:text-xl text-neutral-950 tracking-tight leading-snug">
                REACH-compliant <br /> materials &amp; testing.
              </h4>
              <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed">
                Honest quality in every belt—crafted with EU REACH-compliant hides, LWG-aligned tannery sourcing, and nickel-free hardware to meet strict global buyer standards.
              </p>
            </div>

            <div className="space-y-2">
              <span className="font-mono text-xs text-neutral-400 block font-semibold">02</span>
              <h4 className="font-bold text-lg sm:text-xl text-neutral-950 tracking-tight leading-snug">
                ISO 9001 &amp; MSME ZED <br /> quality discipline.
              </h4>
              <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed">
                Certified quality management and Zero Defect Zero Effect manufacturing ensure uniform leather grading, stable pricing, and reliable FOB/CIF delivery.
              </p>
            </div>

            <div className="space-y-2">
              <span className="font-mono text-xs text-neutral-400 block font-semibold">03</span>
              <h4 className="font-bold text-lg sm:text-xl text-neutral-950 tracking-tight leading-snug">
                Empowering lives <br /> beyond the workshop.
              </h4>
              <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed">
                Committed to community welfare in Kanpur—supporting education for underprivileged children, equal learning, and artisan skill development.
              </p>
            </div>
          </div>

          {/* 6-Column Accredited Certifications & Registrations Strip (Includes ISO 14001) */}
          <div
            className="border-y border-neutral-200 py-8 sm:py-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 items-center justify-items-center text-center"
            role="list"
            aria-label="SS International Certifications and Compliance Standards"
          >
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                role="listitem"
                className="flex flex-col items-center space-y-2.5 sm:space-y-3 group"
              >
                <div className="relative h-14 sm:h-20 w-24 sm:w-28 flex items-center justify-center">
                  <Image
                    src={cert.src}
                    alt={`${cert.name} — ${cert.label}`}
                    width={cert.width}
                    height={cert.height}
                    sizes="(max-width: 640px) 96px, 112px"
                    loading="lazy"
                    className="h-12 sm:h-16 w-auto max-w-[105px] sm:max-w-[115px] object-contain transition-transform duration-300 ease-out group-hover:scale-105 select-none"
                  />
                </div>
                <span className="text-[11px] sm:text-xs font-sans text-neutral-700 font-medium max-w-[165px] leading-snug">
                  {cert.label}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <TransitionLink
              href="/certificates"
              className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-sans font-medium text-neutral-900 border-b border-neutral-900 pb-1.5 hover:gap-3 transition-all"
            >
              <span>View certificates, REACH &amp; ZED reports</span>
              <span>↗</span>
            </TransitionLink>

            <TransitionLink
              href="/contact"
              className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-sans font-medium text-neutral-900 border-b border-neutral-900 pb-1.5 hover:gap-3 transition-all"
            >
              <span>Request compliance &amp; sample brief</span>
              <span>↗</span>
            </TransitionLink>
          </div>
        </div>
      </section>
    </div>
  );
}