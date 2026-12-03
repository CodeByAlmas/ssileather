"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { SITE } from "@/lib/site";

interface CertificateDoc {
  id: string;
  number: string;
  badge: string;
  title: string;
  issuer: string;
  standardCode: string;
  scope: string;
  validity: string;
  image: string;
  summary: string;
}

const CERTIFICATES: CertificateDoc[] = [
  {
    id: "eu-reach",
    number: "01",
    badge: "EU REACH",
    title: "EU REACH Chemical Compliance Declaration & Lab Report",
    issuer: "Accredited Third-Party Testing Laboratory (SGS / Intertek / TÜV)",
    standardCode: "EC No. 1907/2006 (SVHC, Chromium VI, Azo Dyes, Formaldehyde)",
    scope: "Full-grain, vegetable-tanned, buff & split hides, dyes, and edge finishes",
    validity: "Batch-verified per export order",
    image: "/certificates/reach-certificate.jpg",
    summary:
      "Confirms that all leathers, tanning agents, pigments, and adhesives used in SS International belt production comply with European Union REACH restricted substance thresholds.",
  },
  {
    id: "en-1811-nickel",
    number: "02",
    badge: "EN 1811",
    title: "Nickel-Free & Lead-Safe Hardware Metallurgy Certificate",
    issuer: "Export Hardware Metallurgy & Plating Audit",
    standardCode: "EN 1811:2011+A1:2015 & CPSIA Lead-Safe Norms",
    scope: "Solid brass, zinc-alloy buckles, D-rings, rivets & keeper fittings",
    validity: "Verified per hardware lot",
    image: "/certificates/nickel-free-report.jpg",
    summary:
      "Certifies nickel-release compliance and corrosion-resistant surface plating for skin-contact belt buckles supplied to European, UK, and North American brands.",
  },
  {
    id: "export-registration",
    number: "03",
    badge: "CLE / IEC",
    title: "Council for Leather Exports (CLE) & Export Registration",
    issuer: "Government of India — Ministry of Commerce & Industry",
    standardCode: "Registered Leather Goods Manufacturer & Exporter (Kanpur)",
    scope: "Leather belts, fashion straps & leather accessories",
    validity: "Active Member — Est. 2009",
    image: "/certificates/export-registration.jpg",
    summary:
      "Official export registration verifying SS International as an established Kanpur leather belt manufacturer eligible for global FOB and CIF shipments.",
  },
  {
    id: "batch-qc",
    number: "04",
    badge: "100% QC",
    title: "Pre-Shipment Inspection & Red-Seal Benchmark Protocol",
    issuer: "SS International Quality Assurance Lab — Kanpur",
    standardCode: "AQL 2.5 Export Inspection & Gauge Calibration (3.0mm–4.2mm)",
    scope: "Incoming hide grading, in-line stitching & final carton audit",
    validity: "Issued with every bulk shipment",
    image: "/certificates/qc-inspection-certificate.jpg",
    summary:
      "Documents piece-by-piece sizing accuracy, buckle torque testing, colour-fastness rub checks, and packaging compliance against your approved pre-production sample.",
  },
];

export default function CertificatesShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateDoc | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cert-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div
      ref={containerRef}
      className="bg-[#F8F7F4] text-neutral-900 min-h-screen overflow-hidden"
    >
      {/* ========================================================
          1. HERO HEADER
         ======================================================== */}
      <section
        className="pt-32 sm:pt-40 md:pt-44 pb-16 sm:pb-24 bg-[#F8F7F4] border-b border-neutral-200"
        aria-labelledby="certificates-hero-title"
      >
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12">
          <nav
            aria-label="Breadcrumb"
            className="cert-reveal flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-neutral-500 mb-6"
          >
            <TransitionLink href="/" className="hover:text-neutral-950">
              Home
            </TransitionLink>
            <span>/</span>
            <TransitionLink href="/about-us" className="hover:text-neutral-950">
              About SSI
            </TransitionLink>
            <span>/</span>
            <span className="text-neutral-950 font-semibold">Certificates</span>
          </nav>

          <span className="cert-reveal font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-neutral-500 block mb-4 font-medium">
            COMPLIANCE &amp; VERIFICATION // KANPUR, INDIA
          </span>

          <h1
            id="certificates-hero-title"
            className="cert-reveal font-sans font-bold text-4xl sm:text-6xl md:text-7xl lg:text-[6rem] uppercase tracking-[-0.04em] text-neutral-950 leading-[0.93] max-w-5xl"
          >
            CERTIFICATES &amp; <br />
            TEST REPORTS.
          </h1>

          <p className="cert-reveal mt-7 font-sans text-neutral-700 text-base sm:text-lg leading-relaxed max-w-2xl">
            Every export belt shipment from SS International is backed by REACH chemical screening, nickel-free hardware verification, and documented pre-shipment quality audits.
          </p>
        </div>
      </section>

      {/* ========================================================
          2. CERTIFICATES GRID
         ======================================================== */}
      <section
        className="py-16 sm:py-24 bg-white"
        aria-label="Compliance certificates and test reports"
      >
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {CERTIFICATES.map((cert) => {
              const imgError = Boolean(failedImages[cert.id]);
              return (
                <article
                  key={cert.id}
                  className="bg-[#F8F7F4] border border-neutral-200 rounded-md overflow-hidden flex flex-col justify-between"
                  itemScope
                  itemType="https://schema.org/DigitalDocument"
                >
                  <meta itemProp="name" content={cert.title} />
                  <meta itemProp="description" content={cert.summary} />

                  <div>
                    {/* Certificate Preview Stage */}
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="w-full block relative aspect-[16/10] bg-[#EFEDE8] border-b border-neutral-200 overflow-hidden cursor-zoom-in group text-left"
                      aria-label={`Inspect ${cert.title}`}
                    >
                      <span className="absolute top-4 left-4 z-10 bg-neutral-950 text-white font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-xs">
                        {cert.number} / {cert.badge}
                      </span>

                      <span className="absolute top-4 right-4 z-10 bg-white/90 border border-neutral-200 text-neutral-900 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-xs">
                        Inspect ↗
                      </span>

                      {!imgError ? (
                        <Image
                          src={cert.image}
                          alt={cert.title}
                          fill
                          loading="lazy"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [cert.id]: true,
                            }))
                          }
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                          <div className="border-2 border-neutral-900 px-5 py-2.5 font-mono text-sm font-bold tracking-[0.2em] text-neutral-950">
                            {cert.badge}
                          </div>
                          <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-neutral-500 max-w-xs">
                            {cert.standardCode}
                          </p>
                        </div>
                      )}
                    </button>

                    {/* Certificate Details */}
                    <div className="p-6 sm:p-8">
                      <h2 className="font-sans font-bold text-xl sm:text-2xl text-neutral-950 tracking-tight leading-snug">
                        {cert.title}
                      </h2>

                      <p className="mt-3 font-sans text-xs sm:text-sm text-neutral-600 leading-relaxed">
                        {cert.summary}
                      </p>

                      <dl className="mt-6 border-t border-neutral-200 divide-y divide-neutral-200 text-xs">
                        <div className="py-3 grid grid-cols-12 gap-3">
                          <dt className="col-span-4 font-mono uppercase tracking-wider text-neutral-400">
                            Standard
                          </dt>
                          <dd className="col-span-8 font-sans font-medium text-neutral-900">
                            {cert.standardCode}
                          </dd>
                        </div>
                        <div className="py-3 grid grid-cols-12 gap-3">
                          <dt className="col-span-4 font-mono uppercase tracking-wider text-neutral-400">
                            Issuing Body
                          </dt>
                          <dd className="col-span-8 font-sans text-neutral-700">
                            {cert.issuer}
                          </dd>
                        </div>
                        <div className="py-3 grid grid-cols-12 gap-3">
                          <dt className="col-span-4 font-mono uppercase tracking-wider text-neutral-400">
                            Coverage
                          </dt>
                          <dd className="col-span-8 font-sans text-neutral-700">
                            {cert.scope}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 sm:px-8 pb-6 pt-3 border-t border-neutral-200/80 flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      {cert.validity}
                    </span>

                    <TransitionLink
                      href={`/contact?style=${encodeURIComponent(cert.badge)}#collection-brief`}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-semibold text-neutral-950 border-b border-neutral-950 pb-0.5 hover:opacity-70 transition-opacity"
                    >
                      <span>Request PDF Copy</span>
                      <span aria-hidden="true">↗</span>
                    </TransitionLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          3. VENDOR AUDIT CTA
         ======================================================== */}
      <section className="py-16 sm:py-24 border-t border-neutral-200 bg-[#F8F7F4]">
        <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-neutral-500 block mb-3 font-medium">
              BUYER VENDOR ONBOARDING
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-5xl uppercase tracking-[-0.03em] text-neutral-950 leading-[0.96]">
              NEED BATCH LAB REPORTS <br />
              FOR VENDOR AUDIT?
            </h2>
            <p className="mt-4 font-sans text-sm sm:text-base text-neutral-600 leading-relaxed">
              Share your target market compliance requirements or email{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="text-neutral-950 font-medium underline underline-offset-4"
              >
                {SITE.email}
              </a>{" "}
              for full compliance dossiers and accredited test certificates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <TransitionLink
              href="/contact"
              className="inline-flex items-center gap-3 bg-neutral-950 text-white font-mono text-xs uppercase tracking-widest px-7 py-4 rounded-sm hover:bg-neutral-800 transition-colors"
            >
              <span>Request Compliance Dossier</span>
              <span aria-hidden="true">↗</span>
            </TransitionLink>

            <TransitionLink
              href="/responsibility"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neutral-950 border-b border-neutral-950 pb-1.5 hover:opacity-70 transition-opacity"
            >
              <span>Sustainability &amp; Standards</span>
              <span aria-hidden="true">↗</span>
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. CERTIFICATE LIGHTBOX MODAL
         ======================================================== */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-cert-title"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-white text-neutral-900 rounded-md max-w-3xl w-full overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 block">
                  {selectedCert.badge} // {selectedCert.validity}
                </span>
                <h3
                  id="modal-cert-title"
                  className="mt-1 font-sans font-bold text-xl sm:text-2xl text-neutral-950"
                >
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="font-mono text-2xl text-neutral-500 hover:text-neutral-950 cursor-pointer leading-none"
                aria-label="Close certificate preview"
              >
                &times;
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#EFEDE8] rounded-sm overflow-hidden border border-neutral-200">
              {!failedImages[selectedCert.id] ? (
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 760px"
                  className="object-contain"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <span className="border-2 border-neutral-950 px-6 py-3 font-mono text-base font-bold tracking-[0.22em]">
                    {selectedCert.badge} VERIFIED
                  </span>
                  <p className="mt-4 font-sans text-sm text-neutral-700 max-w-md">
                    {selectedCert.standardCode}
                  </p>
                  <p className="mt-2 font-mono text-xs text-neutral-500">
                    {selectedCert.issuer}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="font-sans text-xs sm:text-sm text-neutral-600 max-w-lg">
                {selectedCert.summary}
              </p>
              <TransitionLink
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-neutral-950 text-white font-mono text-xs uppercase tracking-widest px-6 py-3.5 rounded-sm hover:bg-neutral-800 transition-colors shrink-0"
              >
                <span>Request Official Copy</span>
                <span aria-hidden="true">↗</span>
              </TransitionLink>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}