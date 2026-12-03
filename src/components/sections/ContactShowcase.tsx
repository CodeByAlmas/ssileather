"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import InquiryForm from "@/components/sections/InquiryForm";
import { SITE } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

const FACILITY_EXTERIOR_IMAGE = "/editorial/office-studio.jpg";
const KANPUR_MAPS_URL = "https://maps.app.goo.gl/W1YgVRnovcKWX3556";

interface ContactPerson {
  role: string;
  name: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  linkedinHref?: string;
  description: string;
}

const CONTACT_CHANNELS: ContactPerson[] = [
  {
    role: "DIRECTOR / PRODUCT STRATEGY & EXPORTS",
    name: "Maaz Rashid",
    primaryLabel: "+91 80813 24540",
    primaryHref: "tel:+918081324540",
    secondaryLabel: "maaz@ssileather.com",
    secondaryHref: "mailto:maaz@ssileather.com",
    linkedinHref:
      "https://www.linkedin.com/in/maazrashid?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    description:
      "Discuss seasonal belt collections, private-label development, pricing programmes, and FOB / CIF export terms.",
  },
  {
    role: "DIRECTOR / MANUFACTURING & OPERATIONS",
    name: "Abdullah Khan",
    primaryLabel: "+91 98391 85596",
    primaryHref: "tel:+919839185596",
    secondaryLabel: "abdullah@ssileather.com",
    secondaryHref: "mailto:abdullah@ssileather.com",
    linkedinHref:
      "https://www.linkedin.com/in/abdullah-khan-7bb150159?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    description:
      "Coordinate hide specifications, thickness calibration, sampling timelines, and bulk production schedules in Kanpur.",
  },
  {
    role: "GENERAL & VENDOR ENQUIRIES",
    name: "SS International Desk",
    primaryLabel: SITE.email,
    primaryHref: `mailto:${SITE.email}`,
    secondaryLabel: `${SITE.city}, ${SITE.region}, India`,
    secondaryHref: KANPUR_MAPS_URL,
    description:
      "For REACH & ISO compliance documentation, factory audit scheduling, and wholesale catalogue requests.",
  },
];

const BRIEF_CHECKLIST = [
  "Your brand positioning, retail channel, and target price tier",
  "Belt categories (Formal, Casual, Ladies, Fashion / Polo) or reference photos",
  "Preferred hide tannage, strap width (20mm–45mm), and buckle finish",
  "REACH, LWG, or custom private-label packaging requirements",
  "Indicative order quantities by style and target shipment window (2–4 weeks typical lead time)",
];

export default function ContactShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorVisible, setCursorVisible] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-hero-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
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

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMoveCursor}
      className={`bg-[#F8F7F4] text-neutral-900 overflow-hidden relative select-none ${
        cursorVisible ? "cursor-none" : ""
      }`}
    >
      {/* Enlarged Magnetic "Map ↗" Circle Cursor */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-white text-black font-sans text-xs font-bold shadow-2xl flex items-center justify-center transition-all duration-200 ease-out ${
          cursorVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
        }`}
        aria-hidden="true"
      >
        <span className="flex items-center gap-1.5">
          <span>Map</span>
          <span className="text-base font-normal">↗</span>
        </span>
      </div>

      {/* ========================================================
          1. HERO SECTION
         ======================================================== */}
      <section
        className="pt-32 sm:pt-40 md:pt-44 pb-20 sm:pb-24 bg-[#F8F7F4]"
        aria-labelledby="contact-hero-title"
        itemScope
        itemType="https://schema.org/Organization"
      >
        <meta itemProp="name" content="SS International" />
        <meta itemProp="url" content="https://www.ssileather.com/contact" />
        <meta itemProp="email" content={SITE.email} />
        <meta itemProp="telephone" content="+91-80813-24540" />
        <div
          itemProp="address"
          itemScope
          itemType="https://schema.org/PostalAddress"
          className="hidden"
        >
          <meta itemProp="addressLocality" content={SITE.city} />
          <meta itemProp="addressRegion" content={SITE.region} />
          <meta itemProp="addressCountry" content="IN" />
        </div>

        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12">
          <span className="contact-hero-reveal font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-neutral-500 block mb-5 font-medium">
            START A CONVERSATION
          </span>

          <h1
            id="contact-hero-title"
            className="contact-hero-reveal font-sans font-bold text-4xl sm:text-6xl md:text-7xl lg:text-[6.25rem] xl:text-[6.75rem] uppercase tracking-[-0.04em] text-neutral-950 leading-[0.92] max-w-6xl"
          >
            SHARE YOUR <br />
            COLLECTION BRIEF.
          </h1>

          <p className="contact-hero-reveal mt-8 sm:mt-10 font-sans text-neutral-700 text-base sm:text-lg leading-relaxed max-w-xl">
            Tell us the belt style, leather specification, quantity, and destination market. Our Kanpur team replies within one business day with pricing terms and a sample plan.
          </p>

          <div className="contact-hero-reveal mt-10 sm:mt-12 flex flex-wrap items-center gap-8 sm:gap-12">
            <TransitionLink
              href="/manufacturing"
              className="inline-flex items-center justify-between gap-8 text-xs sm:text-sm font-sans font-medium text-neutral-950 border-b border-neutral-950 pb-2 hover:opacity-70 transition-opacity"
            >
              <span>How we manufacture</span>
              <span>↗</span>
            </TransitionLink>

            <a
              href="#collection-brief"
              className="inline-flex items-center justify-between gap-8 text-xs sm:text-sm font-sans font-medium text-neutral-950 border-b border-neutral-950 pb-2 hover:opacity-70 transition-opacity"
            >
              <span>Request a quote</span>
              <span>↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. 3-COLUMN DIRECT CONTACTS + EXISTING INQUIRY FORM
         ======================================================== */}
      <section
        className="py-16 sm:py-24 md:py-28 border-t border-neutral-200 bg-white"
        aria-label="Direct contacts and inquiry brief"
      >
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12">
          {/* 3-Column Leadership & Export Desk Contacts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 pb-16 sm:pb-20 border-b border-neutral-200">
            {CONTACT_CHANNELS.map((channel) => (
              <div
                key={channel.name}
                className="border-t border-neutral-300 pt-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-neutral-500 block font-semibold">
                    {channel.role}
                  </span>

                  <h2 className="mt-4 font-sans font-bold text-2xl sm:text-[1.75rem] text-neutral-950 tracking-tight">
                    {channel.name}
                  </h2>

                  <a
                    href={channel.primaryHref}
                    target={channel.primaryHref.startsWith("http") ? "_blank" : undefined}
                    rel={channel.primaryHref.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="mt-4 flex items-center justify-between text-base sm:text-lg font-sans font-medium text-neutral-950 border-b border-neutral-300 pb-3 hover:border-neutral-950 transition-colors"
                  >
                    <span>{channel.primaryLabel}</span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  {channel.secondaryLabel && channel.secondaryHref && (
                    <div className="mt-2.5 flex flex-col items-start gap-2">
                      <a
                        href={channel.secondaryHref}
                        target={channel.secondaryHref.startsWith("http") ? "_blank" : undefined}
                        rel={channel.secondaryHref.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="inline-block font-mono text-[11px] uppercase tracking-wider text-neutral-500 hover:text-neutral-950 transition-colors"
                      >
                        {channel.secondaryLabel}
                      </a>

                      {channel.linkedinHref && (
                        <a
                          href={channel.linkedinHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${channel.name} on LinkedIn`}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-semibold text-neutral-800 border-b border-neutral-300 pb-0.5 hover:border-neutral-950 hover:text-neutral-950 transition-colors"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="w-3.5 h-3.5 fill-current shrink-0"
                            aria-hidden="true"
                          >
                            <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                          </svg>
                          <span>LinkedIn</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <p className="mt-5 font-sans text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-sm">
                  {channel.description}
                </p>
              </div>
            ))}
          </div>

          {/* 2-Column Split: Brief Checklist Left + Preserved InquiryForm Right */}
          <div
            id="collection-brief"
            className="pt-16 sm:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start scroll-mt-24"
          >
            {/* Left Column: What to Include + Direct Call & Socials */}
            <div className="lg:col-span-5 flex flex-col justify-between lg:min-h-[440px]">
              <div>
                <h2 className="font-sans font-bold text-3xl sm:text-4xl text-neutral-950 tracking-tight leading-[1.08]">
                  Outline your <br />
                  belt programme.
                </h2>

                <ul className="mt-8 space-y-3.5 font-sans text-sm sm:text-[15px] text-neutral-800">
                  {BRIEF_CHECKLIST.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="text-neutral-400 mt-0.5" aria-hidden="true">
                        &bull;
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12 pt-6 border-t border-neutral-200 space-y-4">
                <div>
                  <p className="font-sans text-sm text-neutral-600">
                    Prefer a direct call?{" "}
                    <a
                      href="tel:+918081324540"
                      className="font-semibold text-neutral-950 underline underline-offset-4 hover:opacity-75"
                    >
                      +91 80813 24540
                    </a>
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    SAMPLES: 1–2 WEEKS &bull; BULK: 3–4 WEEKS &bull; {SITE.city}, INDIA
                  </p>
                </div>

                {SITE.socials && Object.keys(SITE.socials).length > 0 && (
                  <div className="flex flex-wrap gap-x-5 gap-y-1.5 pt-1">
                    {Object.entries(SITE.socials).map(([k, v]) => (
                      <a
                        key={k}
                        href={v}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] uppercase tracking-wider text-neutral-600 hover:text-neutral-950 underline underline-offset-4 capitalize"
                      >
                        {k} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Preserved InquiryForm inside Light Editorial Card */}
            <div className="lg:col-span-7 bg-[#F8F7F4] border border-neutral-200 rounded-md p-6 sm:p-10 md:p-12">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. VISIT SSI / KANPUR, INDIA (Office Studio Split)
         ======================================================== */}
      <section
        className="py-20 sm:py-28 md:py-32 border-t border-neutral-200 bg-[#F8F7F4]"
        aria-labelledby="visit-kanpur-title"
      >
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Address & Directions */}
          <div className="lg:col-span-5">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-neutral-500 block mb-4 font-medium">
              VISIT SSI / {SITE.city.toUpperCase()}, INDIA
            </span>

            <h2
              id="visit-kanpur-title"
              className="font-sans font-bold text-3xl sm:text-5xl uppercase tracking-[-0.035em] text-neutral-950 leading-[0.98]"
            >
              STEP INSIDE <br />
              OUR KANPUR <br />
              STUDIO.
            </h2>

            <p className="mt-6 font-sans text-neutral-600 text-sm sm:text-[15px] leading-relaxed max-w-sm">
              Inspect full-grain hide swatches, review buckle hardware libraries, and walk through our belt production floor with our engineering team.
            </p>

            <address className="not-italic mt-8 font-sans text-sm text-neutral-800 leading-relaxed">
              SS International — Leather Belt &amp; Accessories Unit <br />
              {SITE.city}, {SITE.region}, India
            </address>

            <div className="mt-5 space-y-1 font-sans text-sm text-neutral-900">
              <p>
                <a href="tel:+918081324540" className="hover:underline">
                  +91 80813 24540
                </a>{" "}
                /{" "}
                <a href="tel:+919839185596" className="hover:underline">
                  +91 98391 85596
                </a>
              </p>
              <p>
                <a href={`mailto:${SITE.email}`} className="hover:underline">
                  {SITE.email}
                </a>
              </p>
            </div>

            <div className="mt-10 max-w-xs">
              <a
                href={KANPUR_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs sm:text-sm font-sans font-medium text-neutral-950 border-b border-neutral-950 pb-2.5 hover:opacity-70 transition-opacity"
              >
                <span>Get directions</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Right Column: Office Studio Visual + Map Badge */}
          <div className="lg:col-span-7">
            <a
              href={KANPUR_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursorVisible(true)}
              onMouseLeave={() => setCursorVisible(false)}
              className="block relative aspect-[4/3.1] rounded-md overflow-hidden bg-neutral-200 shadow-xl cursor-none group"
            >
              <Image
                src={FACILITY_EXTERIOR_IMAGE}
                alt="SS International leather belt showroom and office studio in Kanpur, India"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <span className="absolute bottom-5 left-5 z-20 inline-flex items-center gap-2 bg-neutral-900/90 backdrop-blur-xs text-white font-sans text-xs font-medium px-5 py-3 rounded-xs shadow-lg group-hover:bg-black transition-colors">
                <span>View location map</span>
                <span aria-hidden="true">↗</span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}